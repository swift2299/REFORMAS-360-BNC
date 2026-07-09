Get-ChildItem 'c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN\DOCS\05_Proyecto\Implementacion_F5_Sprint_02\VERIFY-screenshots' | ForEach-Object {
  Write-Output ('  {0,7}  {1}' -f $_.Length, $_.Name)
}
