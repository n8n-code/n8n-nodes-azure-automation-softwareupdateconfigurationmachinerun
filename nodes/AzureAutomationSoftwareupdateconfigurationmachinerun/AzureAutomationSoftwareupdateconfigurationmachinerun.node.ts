import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAutomationSoftwareupdateconfigurationmachinerun implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Automation Softwareupdateconfigurationmachinerun',
                name: 'N8nDevAzureAutomationSoftwareupdateconfigurationmachinerun',
                icon: { light: 'file:./azure-automation-softwareupdateconfigurationmachinerun.png', dark: 'file:./azure-automation-softwareupdateconfigurationmachinerun.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'APIs for software update configuration management.',
                defaults: { name: 'Azure Automation Softwareupdateconfigurationmachinerun' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAutomationSoftwareupdateconfigurationmachinerunApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
