# PowerShell script to schedule daily Playwright update check at 10 AM
$taskName = "CheckPlaywrightUpdate"
$scriptPath = "C:\Users\JonathanRoss\Downloads\playwright\check-playwright-update.js"
$nodePath = "node"  # Assumes node is in PATH
$action = New-ScheduledTaskAction -Execute $nodePath -Argument $scriptPath
$trigger = New-ScheduledTaskTrigger -Daily -At 10:00AM
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Settings $settings -Description "Check for Playwright updates daily at 10 AM" -Force
