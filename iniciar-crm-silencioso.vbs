Option Explicit

Dim shell
Dim fso
Dim scriptDir
Dim crmCmd
Dim browserArg
Dim ngrokArg
Dim command

Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
crmCmd = scriptDir & "\iniciar-crm-completo.cmd"

browserArg = "edge"
ngrokArg = "on"

If WScript.Arguments.Count >= 1 Then
  browserArg = WScript.Arguments(0)
End If

If WScript.Arguments.Count >= 2 Then
  ngrokArg = WScript.Arguments(1)
End If

command = "cmd /c """"" & crmCmd & """ """ & browserArg & """ """ & ngrokArg & """"""
shell.Run command, 0, False
