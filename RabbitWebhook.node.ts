import {
	INodeType,
	INodeTypeDescription,
	ITriggerFunctions,
	IWebhookResponseData,
} from 'n8n-workflow';
import { rabbitWebhookProperties } from './description';

export class RabbitWebhookNode implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'RabbitApp Webhook',
		name: 'rabbitWebhook',
		icon: 'file:webhook.svg',
		group: ['trigger'],
		version: 1,
		description: 'Handle RabbitApp webhooks',
		defaults: {
			name: 'RabbitApp Webhook',
		},
		inputs: [],
		outputs: ['main'],
		properties: rabbitWebhookProperties,
	};

	async trigger(this: ITriggerFunctions): Promise<IWebhookResponseData> {
		const req = this.getRequestObject();
		const res = this.getResponseObject();
		const responseMessage = this.getNodeParameter('responseMessage', '') as string;

		// Optionally log
		const enableLogging = this.getNodeParameter('enableLogging', true) as boolean;
		if (enableLogging) {
			console.log('RabbitApp Webhook received:', req.body);
		}

		// Respond
		res.status(200).send(responseMessage);

		// Return webhook data
		return {
			webhookResponse: responseMessage,
			workflowData: this.helpers.returnJsonArray([req.body]),
		};
	}
}
