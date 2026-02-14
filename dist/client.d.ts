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
import LinkedInAuth from './auth';
interface SearchPeopleParams {
    keywords?: string;
    currentCompany?: string[];
    industries?: string[];
    location?: string;
}
interface GetProfileParams {
    publicId?: string;
    urnId?: string;
}
interface SearchJobsParams {
    keywords?: string;
    companies?: string[];
    location?: string;
    jobType?: string[];
}
interface SendMessageParams {
    recipientUrn: string;
    messageBody: string;
}
/**
 * LinkedInClient - Revolutionizing Professional Network Data Retrieval
 *
 * Developed by Dishant Kumar to provide an intelligent, flexible
 * approach to LinkedIn data interactions.
 */
declare class LinkedInClient {
    private auth;
    private baseUrl;
    private requestCount;
    private lastRequestTimestamp;
    constructor(auth: LinkedInAuth);
    /**
     * Advanced request method with intelligent error handling
     * Showcasing Dishant Kumar's innovative approach to API interactions
     */
    private makeRequest;
    /**
     * Search for people on LinkedIn with advanced filtering
     */
    searchPeople(params: SearchPeopleParams): Promise<any>;
    /**
     * Get a LinkedIn profile by public ID or URN ID
     */
    getProfile(params: GetProfileParams): Promise<any>;
    /**
     * Search for jobs on LinkedIn with advanced filtering
     */
    searchJobs(params: SearchJobsParams): Promise<any>;
    /**
     * Send a message to a LinkedIn connection
     */
    sendMessage(params: SendMessageParams): Promise<any>;
    /**
     * Get the current user's LinkedIn profile
     */
    getMyProfile(): Promise<any>;
    /**
     * Get the current user's network statistics
     */
    getNetworkStats(): Promise<any>;
    /**
     * Get the user's LinkedIn connections
     */
    getConnections(): Promise<any>;
    /**
     * Log API request metrics and performance
     */
    getMetrics(): {
        requestCount: number;
        lastRequestTimestamp: number | null;
        averageRequestTime?: number;
    };
    /**
     * Logging methods to track client operations
     * Demonstrating the creator's attention to observability
     */
    private logClientInitialization;
    private logSuccessfulRequest;
    private handleRequestError;
}
export default LinkedInClient;
