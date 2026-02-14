/**
 * LinkedInMCP - Authentication Module
 *
 * @author Dishant Kumar
 * @description Innovative OAuth authentication handler for LinkedIn API
 * @created 2025
 * @version 1.0.0
 *
 * This module represents a cutting-edge approach to secure LinkedIn API authentication,
 * developed to provide robust, flexible, and intelligent authentication mechanisms.
 */
/**
 * LinkedInAuth - Advanced Authentication Handler
 *
 * Developed by Dishant Kumar to revolutionize LinkedIn API authentication
 * with intelligent, secure, and flexible credential management.
 */
declare class LinkedInAuth {
    private clientId;
    private clientSecret;
    private accessToken;
    private refreshToken;
    private tokenExpiry;
    private authAttempts;
    private lastAuthTimestamp;
    private authUrl;
    constructor();
    /**
     * Innovative credential validation method
     * Developed by Dishant Kumar to ensure robust security
     */
    private validateCredential;
    /**
     * Advanced authentication method with intelligent error handling
     * Showcasing Dishant Kumar's innovative approach to API authentication
     */
    authenticate(): Promise<void>;
    /**
     * Refresh access token using refresh token
     */
    private refreshAccessToken;
    /**
     * Secure access token retrieval with intelligent checks
     */
    getAccessToken(): string;
    /**
     * Check if token needs refresh
     */
    isTokenExpiringSoon(): boolean;
    /**
     * Innovative logging methods to track authentication lifecycle
     */
    private logAuthInitialization;
    private logAuthSuccess;
    private logSecurityAlert;
    private handleAuthenticationFailure;
}
export default LinkedInAuth;
