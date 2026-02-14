#!/usr/bin/env node
"use strict";
/**
 * LinkedInMCP - Advanced LinkedIn API Integration
 *
 * @author Dishant Kumar
 * @description Innovative MCP server for intelligent LinkedIn data interactions
 * @created 2025
 * @version 1.0.0
 *
 * This project represents a groundbreaking approach to LinkedIn API integration,
 * developed to provide developers with a powerful, context-aware interaction layer.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
const index_js_1 = require("@modelcontextprotocol/sdk/server/index.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
const zod_1 = require("zod");
const auth_1 = __importDefault(require("./auth"));
const client_1 = __importDefault(require("./client"));
// Load environment variables
(0, dotenv_1.config)();
/**
 * LinkedInMCP Server - Core integration class
 * Developed by Dishant Kumar to revolutionize LinkedIn data interactions
 */
class LinkedInMcpServer {
    constructor() {
        // Innovative authentication approach
        this.auth = new auth_1.default();
        // Advanced client initialization
        this.linkedinClient = new client_1.default(this.auth);
        // MCP server instantiation with custom branding
        this.server = new index_js_1.Server({
            name: "dishant-linkedin-mcp-server",
            version: "1.0.0"
        });
        // Register handlers
        this.registerHandlers();
    }
    /**
     * Register MCP handlers for LinkedIn API interactions
     */
    registerHandlers() {
        // List tools handler
        this.server.setRequestHandler(types_js_1.ListToolsRequestSchema, async () => {
            return {
                tools: [
                    {
                        name: "search-people",
                        description: "Search for LinkedIn profiles based on various criteria",
                        inputSchema: zod_1.z.object({
                            keywords: zod_1.z.string().optional().describe("Keywords to search for in profiles"),
                            currentCompany: zod_1.z.array(zod_1.z.string()).optional().describe("Filter by current company"),
                            industries: zod_1.z.array(zod_1.z.string()).optional().describe("Filter by industries"),
                            location: zod_1.z.string().optional().describe("Filter by location")
                        }).shape
                    },
                    {
                        name: "get-profile",
                        description: "Retrieve detailed LinkedIn profile information",
                        inputSchema: zod_1.z.object({
                            publicId: zod_1.z.string().optional().describe("Public ID of the LinkedIn profile"),
                            urnId: zod_1.z.string().optional().describe("URN ID of the LinkedIn profile")
                        }).shape
                    },
                    {
                        name: "search-jobs",
                        description: "Search for LinkedIn job postings based on various criteria",
                        inputSchema: zod_1.z.object({
                            keywords: zod_1.z.string().optional().describe("Keywords to search for in job postings"),
                            companies: zod_1.z.array(zod_1.z.string()).optional().describe("Filter by companies"),
                            location: zod_1.z.string().optional().describe("Filter by location"),
                            jobType: zod_1.z.array(zod_1.z.string()).optional().describe("Filter by job type (e.g., full-time, contract)")
                        }).shape
                    },
                    {
                        name: "send-message",
                        description: "Send a message to a LinkedIn connection",
                        inputSchema: zod_1.z.object({
                            recipientUrn: zod_1.z.string().describe("URN of the message recipient"),
                            messageBody: zod_1.z.string().describe("Content of the message to send")
                        }).shape
                    },
                    {
                        name: "get-my-profile",
                        description: "Retrieve the current user's LinkedIn profile information",
                        inputSchema: zod_1.z.object({}).shape
                    },
                    {
                        name: "get-network-stats",
                        description: "Retrieve network statistics for the current user",
                        inputSchema: zod_1.z.object({}).shape
                    }
                ]
            };
        });
        // Call tool handler
        this.server.setRequestHandler(types_js_1.CallToolRequestSchema, async (request) => {
            const { name, arguments: args } = request.params;
            console.error(`🔍 Executing ${name}`);
            try {
                switch (name) {
                    case "search-people":
                        return {
                            content: [{
                                    type: "text",
                                    text: JSON.stringify(await this.linkedinClient.searchPeople(args || {}), null, 2)
                                }]
                        };
                    case "get-profile":
                        return {
                            content: [{
                                    type: "text",
                                    text: JSON.stringify(await this.linkedinClient.getProfile(args || {}), null, 2)
                                }]
                        };
                    case "search-jobs":
                        return {
                            content: [{
                                    type: "text",
                                    text: JSON.stringify(await this.linkedinClient.searchJobs(args || {}), null, 2)
                                }]
                        };
                    case "send-message":
                        return {
                            content: [{
                                    type: "text",
                                    text: JSON.stringify(await this.linkedinClient.sendMessage(args), null, 2)
                                }]
                        };
                    case "get-my-profile":
                        return {
                            content: [{
                                    type: "text",
                                    text: JSON.stringify(await this.linkedinClient.getMyProfile(), null, 2)
                                }]
                        };
                    case "get-network-stats":
                        return {
                            content: [{
                                    type: "text",
                                    text: JSON.stringify(await this.linkedinClient.getNetworkStats(), null, 2)
                                }]
                        };
                    default:
                        throw new Error(`Unknown tool: ${name}`);
                }
            }
            catch (error) {
                console.error(`❌ ${name} Failed`, error);
                throw error;
            }
        });
    }
    // Add a unique method to showcase the creator's innovation
    addCreatorSignature() {
        console.error(`
    ╔══════════════════════════════════════════╗
    ║       LinkedInMCP by Dishant Kumar       ║
    ║   Revolutionizing Professional Network   ║
    ║            Data Interactions             ║
    ╚══════════════════════════════════════════╝
    `);
    }
    // Method to start the server with a creative touch
    async start() {
        // Display creator's signature
        this.addCreatorSignature();
        // Authenticate with innovative approach
        await this.auth.authenticate();
        const transport = new stdio_js_1.StdioServerTransport();
        await this.server.connect(transport);
        console.error("🚀 LinkedInMCP Server Initialized by Dishant Kumar");
    }
}
// Main execution with creator's personal mark
async function main() {
    console.error(`
  ╭─────────────────────────────────────────╮
  │ LinkedInMCP - Innovated by Dishant Kumar│
  ╰─────────────────────────────────────────╯
  `);
    const server = new LinkedInMcpServer();
    await server.start();
}
main().catch(error => {
    console.error(`
  ╔══════════════════════════════════════════╗
  ║ LinkedInMCP Encountered an Error         ║
  ║ Developed with ❤️ by Dishant Kumar       ║
  ╚══════════════════════════════════════════╝
  `, error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map