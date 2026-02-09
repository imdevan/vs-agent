import * as vscode from 'vscode'

export const activate = (context: vscode.ExtensionContext) => {
	console.log('Agent Mode extension is now active')

	const disposable = vscode.commands.registerCommand('agent-mode.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from Agent Mode!')
	})

	context.subscriptions.push(disposable)
}

export const deactivate = () => {}
