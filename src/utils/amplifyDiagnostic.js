import { fetchAuthSession, getCurrentUser } from 'aws-amplify/auth';
import { Amplify } from 'aws-amplify';

/**
 * Amplify Diagnostic Utility
 * Helps diagnose authentication and S3 access issues
 */
export class AmplifyDiagnostic {
  /**
   * Get current authentication status
   */
  static async getAuthStatus() {
    try {
      console.log('[AmplifyDiagnostic] Checking auth status...');

      // Get current user
      let user = null;
      let userError = null;
      try {
        user = await getCurrentUser();
        console.log('[AmplifyDiagnostic] Current user:', user);
      } catch (err) {
        userError = err;
        console.log('[AmplifyDiagnostic] No authenticated user:', err.message);
      }

      // Get auth session
      let session = null;
      let sessionError = null;
      try {
        session = await fetchAuthSession();
        console.log('[AmplifyDiagnostic] Auth session:', {
          tokens: session.tokens ? 'Present' : 'Missing',
          credentials: session.credentials ? 'Present' : 'Missing',
          identityId: session.identityId || 'None'
        });
      } catch (err) {
        sessionError = err;
        console.error('[AmplifyDiagnostic] Session error:', err);
      }

      // Get Amplify configuration
      const config = Amplify.getConfig();
      console.log('[AmplifyDiagnostic] Amplify config:', {
        region: config.Storage?.S3?.region,
        bucket: config.Storage?.S3?.bucket,
        authType: config.API?.GraphQL?.defaultAuthMode,
        userPoolId: config.Auth?.Cognito?.userPoolId
      });

      return {
        isAuthenticated: !!user && !userError,
        user,
        userError,
        session,
        sessionError,
        config
      };
    } catch (error) {
      console.error('[AmplifyDiagnostic] Error checking auth status:', error);
      return {
        isAuthenticated: false,
        error
      };
    }
  }

  /**
   * Test S3 access with current credentials
   */
  static async testS3Access() {
    try {
      console.log('[AmplifyDiagnostic] Testing S3 access...');

      const authStatus = await this.getAuthStatus();
      console.log('[AmplifyDiagnostic] Auth status for S3 test:', authStatus.isAuthenticated);

      // Try to generate a URL for a test key
      const { getUrl } = await import('aws-amplify/storage');

      const testKey = 'test-image.jpg';
      console.log('[AmplifyDiagnostic] Attempting to generate URL for test key:', testKey);

      const result = await getUrl({
        key: testKey,
        options: {
          accessLevel: 'guest', // Use guest access level for consistency
          expiresIn: 3600
        }
      });

      console.log('[AmplifyDiagnostic] S3 URL generation successful:', result.url.toString());
      return {
        success: true,
        url: result.url.toString()
      };
    } catch (error) {
      console.error('[AmplifyDiagnostic] S3 access test failed:', error);
      return {
        success: false,
        error: {
          message: error.message,
          code: error.code,
          statusCode: error.statusCode,
          name: error.name
        }
      };
    }
  }

  /**
   * Run comprehensive diagnostic
   */
  static async runDiagnostic() {
    console.log('🔍 [AmplifyDiagnostic] Starting comprehensive diagnostic...');

    const authStatus = await this.getAuthStatus();
    const s3Test = await this.testS3Access();

    const diagnostic = {
      timestamp: new Date().toISOString(),
      authStatus,
      s3Test,
      recommendations: []
    };

    // Generate recommendations
    if (!authStatus.isAuthenticated) {
      diagnostic.recommendations.push('User is not authenticated - check login flow');
    }

    if (authStatus.sessionError) {
      diagnostic.recommendations.push('Auth session error - check Cognito configuration');
    }

    if (!s3Test.success) {
      if (s3Test.error?.code === 'AccessDenied' || s3Test.error?.statusCode === 403) {
        diagnostic.recommendations.push('S3 access denied - check IAM role permissions');
      } else if (s3Test.error?.code === 'NoCredentials') {
        diagnostic.recommendations.push('No AWS credentials available - check authentication');
      } else {
        diagnostic.recommendations.push(`S3 error: ${s3Test.error?.message}`);
      }
    }

    console.log('📊 [AmplifyDiagnostic] Diagnostic complete:', diagnostic);
    return diagnostic;
  }
}

export default AmplifyDiagnostic;