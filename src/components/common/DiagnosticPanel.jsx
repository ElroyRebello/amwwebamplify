import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, Button, Collapse, Alert } from '@mui/material';
import { ExpandMore, ExpandLess, BugReport } from '@mui/icons-material';
import AmplifyDiagnostic from '../../utils/amplifyDiagnostic';

/**
 * Development-only diagnostic panel for debugging S3 and auth issues
 */
const DiagnosticPanel = () => {
  const [expanded, setExpanded] = useState(false);
  const [diagnostic, setDiagnostic] = useState(null);
  const [loading, setLoading] = useState(false);

  const runDiagnostic = async () => {
    setLoading(true);
    try {
      const result = await AmplifyDiagnostic.runDiagnostic();
      setDiagnostic(result);
    } catch (error) {
      console.error('Diagnostic failed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Auto-run diagnostic on mount
    runDiagnostic();
  }, []);

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <Paper
      sx={{
        position: 'fixed',
        top: 80,
        right: 16,
        width: 400,
        zIndex: 1000,
        maxHeight: '80vh',
        overflow: 'auto'
      }}
    >
      <Box
        sx={{
          p: 2,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: expanded ? '1px solid #e0e0e0' : 'none'
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <BugReport color="primary" />
          <Typography variant="h6">S3 Diagnostic</Typography>
        </Box>
        {expanded ? <ExpandLess /> : <ExpandMore />}
      </Box>

      <Collapse in={expanded}>
        <Box sx={{ p: 2 }}>
          <Button
            variant="contained"
            size="small"
            onClick={runDiagnostic}
            disabled={loading}
            sx={{ mb: 2 }}
          >
            {loading ? 'Running...' : 'Run Diagnostic'}
          </Button>

          {diagnostic && (
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Authentication Status:
              </Typography>
              <Alert
                severity={diagnostic.authStatus.isAuthenticated ? 'success' : 'error'}
                sx={{ mb: 2, fontSize: '0.8rem' }}
              >
                {diagnostic.authStatus.isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
                {diagnostic.authStatus.user && (
                  <div>User: {diagnostic.authStatus.user.username}</div>
                )}
              </Alert>

              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                S3 Access Test:
              </Typography>
              <Alert
                severity={diagnostic.s3Test.success ? 'success' : 'error'}
                sx={{ mb: 2, fontSize: '0.8rem' }}
              >
                {diagnostic.s3Test.success ? 'S3 Access OK' : 'S3 Access Failed'}
                {diagnostic.s3Test.error && (
                  <div>Error: {diagnostic.s3Test.error.message}</div>
                )}
              </Alert>

              {diagnostic.recommendations.length > 0 && (
                <>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Recommendations:
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    {diagnostic.recommendations.map((rec, index) => (
                      <Alert key={index} severity="warning" sx={{ mb: 1, fontSize: '0.8rem' }}>
                        {rec}
                      </Alert>
                    ))}
                  </Box>
                </>
              )}

              <Typography variant="caption" color="text.secondary">
                Last updated: {new Date(diagnostic.timestamp).toLocaleTimeString()}
              </Typography>
            </Box>
          )}
        </Box>
      </Collapse>
    </Paper>
  );
};

export default DiagnosticPanel;