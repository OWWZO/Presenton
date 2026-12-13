$root = Split-Path -Parent $PSScriptRoot
$scheduledTaskName = 'PresentonDevClean'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$outLog = Join-Path $PSScriptRoot "dev-out-$stamp.log"
$errLog = Join-Path $PSScriptRoot "dev-err-$stamp.log"

$ancestorIds = @()
$currentProcessId = $PID
while ($currentProcessId -and $currentProcessId -notin $ancestorIds) {
  $ancestorIds += $currentProcessId
  $currentProcess = Get-CimInstance Win32_Process -Filter "ProcessId=$currentProcessId" -ErrorAction SilentlyContinue
  if (-not $currentProcess) { break }
  $currentProcessId = $currentProcess.ParentProcessId
}

$processIds = @(
  Get-CimInstance Win32_Process |
    Where-Object {
      ($_.Name -eq 'electron.exe' -and $_.ExecutablePath -eq 'D:\Presenton\electron\node_modules\electron\dist\electron.exe') -or
      ($_.CommandLine -match 'D:\\Presenton\\servers\\nextjs\\node_modules\\next\\dist\\server\\lib\\start-server\.js') -or
      ($_.CommandLine -match 'next dev .*-p \d+') -or
      ($_.CommandLine -match 'server\.py --port \d+ --reload true')
    } |
    Select-Object -ExpandProperty ProcessId
)

foreach ($processId in ($processIds | Select-Object -Unique)) {
  if ($processId -in $ancestorIds) { continue }
  Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
}

$existingTask = Get-ScheduledTask -TaskName $scheduledTaskName -ErrorAction SilentlyContinue
if ($existingTask) {
  Stop-ScheduledTask -TaskName $scheduledTaskName -ErrorAction SilentlyContinue
  Unregister-ScheduledTask -TaskName $scheduledTaskName -Confirm:$false
}

foreach ($path in @($outLog, $errLog)) {
  if (Test-Path -LiteralPath $path) { Remove-Item -LiteralPath $path -Force }
}

$argument = '/c ""D:\NodeJS\npm.cmd" run dev > "{0}" 2> "{1}""' -f $outLog, $errLog
$settings = New-ScheduledTaskSettingsSet -ExecutionTimeLimit ([TimeSpan]::Zero)
$action = New-ScheduledTaskAction -Execute 'cmd.exe' -Argument $argument -WorkingDirectory $PSScriptRoot
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddSeconds(-1)
Register-ScheduledTask -TaskName $scheduledTaskName -Action $action -Trigger $trigger -Settings $settings -RunLevel Limited -Force | Out-Null
Start-ScheduledTask -TaskName $scheduledTaskName

Write-Host "Presenton is starting. Logs: $outLog"

