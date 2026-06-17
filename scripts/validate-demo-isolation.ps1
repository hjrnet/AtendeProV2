param(
    [string]$ConnectionString = $env:DATABASE_URL,
    [string]$HostName = $env:POSTGRES_HOST,
    [int]$Port = $(if ($env:POSTGRES_PORT) { [int]$env:POSTGRES_PORT } else { 5432 }),
    [string]$Database = $env:POSTGRES_DB,
    [string]$User = $env:POSTGRES_USER,
    [string]$Password = $env:POSTGRES_PASSWORD
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command psql -ErrorAction SilentlyContinue)) {
    throw "psql nao encontrado no PATH. Instale o cliente PostgreSQL ou execute dentro de um container com psql."
}

if (-not $ConnectionString) {
    if (-not $HostName -or -not $Database -or -not $User) {
        throw "Informe DATABASE_URL ou POSTGRES_HOST, POSTGRES_DB e POSTGRES_USER para validar o banco alvo."
    }
    $ConnectionString = "postgresql://$User@$HostName`:$Port/$Database"
}

if ($Password) {
    $env:PGPASSWORD = $Password
}

$sql = @"
with achados as (
    select 'empresas_demo' as item, count(*) as total
    from empresas
    where upper(coalesce(documento, '')) like 'DEMO%'
       or lower(coalesce(email, '')) like '%@atendepro.local'
       or lower(coalesce(email, '')) like '%@demo.atendepro.local'
       or upper(coalesce(nome_fantasia, '')) like '%DEMO%'
    union all
    select 'usuarios_demo' as item, count(*) as total
    from auth_usuarios
    where lower(coalesce(email, '')) like '%@atendepro.local'
       or lower(coalesce(email, '')) like '%@demo.atendepro.local'
    union all
    select 'clientes_pacientes_demo' as item, count(*) as total
    from clientes_pacientes
    where lower(coalesce(email, '')) like '%@atendepro.local'
       or lower(coalesce(email, '')) like '%@demo.atendepro.local'
       or upper(coalesce(nome, '')) like '%DEMO%'
    union all
    select 'changeset_demo_0020_aplicado' as item, count(*) as total
    from databasechangelog
    where id = '0020-insert-dados-demo-precificacao'
)
select item || '=' || total
from achados
where total > 0
order by item;
"@

$resultado = & psql $ConnectionString -v ON_ERROR_STOP=1 -t -A -c $sql

if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

$linhas = $resultado | Where-Object { $_ -and $_.Trim() }
if ($linhas) {
    Write-Error ("Massa demo encontrada no banco alvo: " + ($linhas -join "; "))
    exit 1
}

Write-Host "Banco validado: nenhuma massa demo conhecida encontrada."
