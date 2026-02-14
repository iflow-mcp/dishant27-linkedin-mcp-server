"use strict";
/**
 * LinkedInMCP - Advanced LinkedIn Client
 *
 * @author Dishant Kumar
 * @description Innovative LinkedIn API client with intelligent data retrieval
 * @created 2025
 * @version 1.0.0
 *
 * This module represents a cutting-edge approach to LinkedIn data interaction,
 * developed to provide developers with powerful, context-aware API capabilities.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
/**
 * LinkedInClient - Revolutionizing Professional Network Data Retrieval
 *
 * Developed by Dishant Kumar to provide an intelligent, flexible
 * approach to LinkedIn data interactions.
 */
class LinkedInClient {
    constructor(auth) {
        this.baseUrl = 'https://api.linkedin.com/v2';
        // Innovative request tracking
        this.requestCount = 0;
        this.lastRequestTimestamp = null;
        this.auth = auth;
        this.logClientInitialization();
    }
    /**
     * Advanced request method with intelligent error handling
     * Showcasing Dishant Kumar's innovative approach to API interactions
     */
    async makeRequest(method, endpoint, data) {
        try {
            // Increment request tracking
            this.requestCount++;
            this.lastRequestTimestamp = Date.now();
            // Check if token is expiring soon and refresh if needed
            if (this.auth.isTokenExpiringSoon()) {
                await this.auth.authenticate();
            }
            // Intelligent request configuration
            const response = await (0, axios_1.default)({
                method,
                url: `${this.baseUrl}${endpoint}`,
                headers: {
                    'Authorization': `Bearer ${this.auth.getAccessToken()}`,
                    'Content-Type': 'application/json',
                    'x-li-format': 'json',
                    'X-DishantMCP-RequestID': `REQ_${this.requestCount}`
                },
                data
            });
            // Log successful request
            this.logSuccessfulRequest(endpoint);
            return response.data;
        }
        catch (error) {
            // Advanced error handling
            this.handleRequestError(error, endpoint);
            throw error;
        }
    }
    /**
     * Search for people on LinkedIn with advanced filtering
     */
    async searchPeople(params) {
        // Build query parameters for search
        const queryParams = new URLSearchParams();
        if (params.keywords) {
            queryParams.append('keywords', params.keywords);
        }
        if (params.location) {
            queryParams.append('location', params.location);
        }
        // Current company filters
        if (params.currentCompany && params.currentCompany.length > 0) {
            params.currentCompany.forEach((company, index) => {
                queryParams.append(`current-company[${index}]`, company);
            });
        }
        // Industry filters
        if (params.industries && params.industries.length > 0) {
            params.industries.forEach((industry, index) => {
                queryParams.append(`facet-industry[${index}]`, industry);
            });
        }
        // Make the request
        return this.makeRequest('get', `/search/people?${queryParams.toString()}`);
    }
    /**
     * Get a LinkedIn profile by public ID or URN ID
     */
    async getProfile(params) {
        if (!params.publicId && !params.urnId) {
            throw new Error('Either publicId or urnId must be provided');
        }
        let endpoint = '';
        if (params.publicId) {
            endpoint = `/people/${params.publicId}`;
        }
        else if (params.urnId) {
            endpoint = `/people/${encodeURIComponent(params.urnId)}`;
        }
        // Add profile fields to include
        endpoint += '?projection=(id,firstName,lastName,profilePicture,headline,summary,industry,location,positions,educations,skills)';
        return this.makeRequest('get', endpoint);
    }
    /**
     * Search for jobs on LinkedIn with advanced filtering
     */
    async searchJobs(params) {
        // Build query parameters for job search
        const queryParams = new URLSearchParams();
        if (params.keywords) {
            queryParams.append('keywords', params.keywords);
        }
        if (params.location) {
            queryParams.append('location', params.location);
        }
        // Company filters
        if (params.companies && params.companies.length > 0) {
            params.companies.forEach((company, index) => {
                queryParams.append(`company-name[${index}]`, company);
            });
        }
        // Job type filters
        if (params.jobType && params.jobType.length > 0) {
            params.jobType.forEach((type, index) => {
                queryParams.append(`job-type[${index}]`, type);
            });
        }
        // Make the request
        return this.makeRequest('get', `/jobs/search?${queryParams.toString()}`);
    }
    /**
     * Send a message to a LinkedIn connection
     */
    async sendMessage(params) {
        const messageData = {
            recipients: {
                person: params.recipientUrn
            },
            subject: 'LinkedIn MCP Connection',
            body: params.messageBody,
            messageType: 'INMAIL'
        };
        return this.makeRequest('post', '/messages', messageData);
    }
    /**
     * Get the current user's LinkedIn profile
     */
    async getMyProfile() {
        return this.makeRequest('get', '/me?projection=(id,firstName,lastName,profilePicture,headline)');
    }
    /**
     * Get the current user's network statistics
     */
    async getNetworkStats() {
        return this.makeRequest('get', '/networkSizes/~');
    }
    /**
     * Get the user's LinkedIn connections
     */
    async getConnections() {
        return this.makeRequest('get', '/connections?start=0&count=50');
    }
    /**
     * Log API request metrics and performance
     */
    getMetrics() {
        return {
            requestCount: this.requestCount,
            lastRequestTimestamp: this.lastRequestTimestamp
        };
    }
    /**
     * Logging methods to track client operations
     * Demonstrating the creator's attention to observability
     */
    logClientInitialization() {
        console.error(`
    ╔══════════════════════════════════════════╗
    ║   LinkedInMCP Client Initialized         ║
    ║   Innovated by Dishant Kumar             ║
    ╚══════════════════════════════════════════╝
    `);
    }
    logSuccessfulRequest(endpoint) {
        console.error(`
    ✅ LinkedIn API Request Successful
    🔗 Endpoint: ${endpoint}
    🔢 Request Count: ${this.requestCount}
    🕒 Timestamp: ${new Date().toISOString()}
    `);
    }
    handleRequestError(error, endpoint) {
        console.error(`
    ❌ LinkedIn API Request Failed
    🔗 Endpoint: ${endpoint}
    📝 Error Details: ${error.message}
    🕒 Timestamp: ${new Date().toISOString()}
    🚀 Developed by Dishant Kumar
    `);
    }
}
exports.default = LinkedInClient;
//# sourceMappingURL=client.js.map