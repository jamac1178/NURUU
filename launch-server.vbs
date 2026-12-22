Option Explicit

Dim shell, fileSystem, projectFolder, request
Set shell = CreateObject("WScript.Shell")
Set fileSystem = CreateObject("Scripting.FileSystemObject")
projectFolder = fileSystem.GetParentFolderName(WScript.ScriptFullName)

On Error Resume Next
Set request = CreateObject("WinHttp.WinHttpRequest.5.1")
request.SetTimeouts 1000, 1000, 1000, 1000
request.Open "HEAD", "http://127.0.0.1:8766/", False
request.Send
If Err.Number = 0 Then
  If request.Status >= 200 And request.Status < 400 Then WScript.Quit
End If
Err.Clear
On Error GoTo 0

shell.CurrentDirectory = projectFolder
shell.Run "python """ & projectFolder & "\server.py""", 0, False
