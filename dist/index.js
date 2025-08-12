#!/usr/bin/env node
import 'dotenv/config';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import { SupabaseService } from './supabase.js';
const supabaseService = new SupabaseService();
const server = new Server({
    name: 'tutoring-crm-supabase',
    version: '1.0.0',
}, {
    capabilities: {
        tools: {},
    },
});
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: 'supabase_query',
                description: 'Query data from a Supabase table',
                inputSchema: {
                    type: 'object',
                    properties: {
                        table: {
                            type: 'string',
                            description: 'The table name to query',
                        },
                        select: {
                            type: 'string',
                            description: 'Columns to select (default: *)',
                        },
                        filter: {
                            type: 'object',
                            description: 'Filter conditions as key-value pairs',
                        },
                        limit: {
                            type: 'number',
                            description: 'Maximum number of rows to return',
                        },
                        orderBy: {
                            type: 'object',
                            properties: {
                                column: {
                                    type: 'string',
                                    description: 'Column to order by',
                                },
                                ascending: {
                                    type: 'boolean',
                                    description: 'Sort order (default: true)',
                                },
                            },
                            required: ['column'],
                        },
                    },
                    required: ['table'],
                },
            },
            {
                name: 'supabase_insert',
                description: 'Insert data into a Supabase table',
                inputSchema: {
                    type: 'object',
                    properties: {
                        table: {
                            type: 'string',
                            description: 'The table name to insert into',
                        },
                        data: {
                            type: ['object', 'array'],
                            description: 'Data to insert (single object or array of objects)',
                        },
                    },
                    required: ['table', 'data'],
                },
            },
            {
                name: 'supabase_update',
                description: 'Update data in a Supabase table',
                inputSchema: {
                    type: 'object',
                    properties: {
                        table: {
                            type: 'string',
                            description: 'The table name to update',
                        },
                        data: {
                            type: 'object',
                            description: 'Data to update',
                        },
                        filter: {
                            type: 'object',
                            description: 'Filter conditions to identify rows to update',
                        },
                    },
                    required: ['table', 'data', 'filter'],
                },
            },
            {
                name: 'supabase_delete',
                description: 'Delete data from a Supabase table',
                inputSchema: {
                    type: 'object',
                    properties: {
                        table: {
                            type: 'string',
                            description: 'The table name to delete from',
                        },
                        filter: {
                            type: 'object',
                            description: 'Filter conditions to identify rows to delete',
                        },
                    },
                    required: ['table', 'filter'],
                },
            },
        ],
    };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    if (!args) {
        throw new Error('Missing arguments');
    }
    const toolArgs = args;
    try {
        switch (name) {
            case 'supabase_query': {
                const result = await supabaseService.query(toolArgs.table, {
                    select: toolArgs.select,
                    filter: toolArgs.filter,
                    limit: toolArgs.limit,
                    orderBy: toolArgs.orderBy,
                });
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'supabase_insert': {
                const result = await supabaseService.insert(toolArgs.table, toolArgs.data);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'supabase_update': {
                const result = await supabaseService.update(toolArgs.table, toolArgs.data, toolArgs.filter);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'supabase_delete': {
                const result = await supabaseService.delete(toolArgs.table, toolArgs.filter);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
    }
    catch (error) {
        return {
            content: [
                {
                    type: 'text',
                    text: `Error: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
});
async function main() {
    try {
        const transport = new StdioServerTransport();
        await server.connect(transport);
        console.error('MCP server started successfully');
    }
    catch (error) {
        console.error('Failed to start MCP server:', error);
        process.exit(1);
    }
}
main();
//# sourceMappingURL=index.js.map