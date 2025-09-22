import { INodeProperties } from 'n8n-workflow';

export const rabbitWebhookProperties: INodeProperties[] = [
    {
        displayName: 'RabbitApp Webhook',
        name: 'webhookName',
        type: 'string',
        default: 'my-rabbit-webhook',
        placeholder: 'my-rabbit-webhook',
        description: 'Custom RabbitApp Webhook',
        required: true,
    },
	{
		displayName: 'Response Message',
		name: 'responseMessage',
		type: 'string',
		default: 'Webhook received!',
		description: 'Message returned when the webhook is triggered',
	},
	{
		displayName: 'Enable Logging',
		name: 'enableLogging',
		type: 'boolean',
		default: true,
		description: 'Log incoming webhook requests to n8n logs',
	},
];
