import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAutomationSoftwareupdateconfigurationmachinerunApi implements ICredentialType {
        name = 'N8nDevAzureAutomationSoftwareupdateconfigurationmachinerunApi';

        displayName = 'Azure Automation Softwareupdateconfigurationmachinerun API';

        icon: Icon = { light: 'file:../nodes/AzureAutomationSoftwareupdateconfigurationmachinerun/azure-automation-softwareupdateconfigurationmachinerun.png', dark: 'file:../nodes/AzureAutomationSoftwareupdateconfigurationmachinerun/azure-automation-softwareupdateconfigurationmachinerun.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Automation Softwareupdateconfigurationmachinerun API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
