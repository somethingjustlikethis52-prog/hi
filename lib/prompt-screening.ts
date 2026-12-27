import { getWaffoClient } from './waffo';

export interface PromptScreeningResult {
  safe: boolean;
  categories?: string[];
  message?: string;
}

/**
 * Screen user prompt for content safety before video generation
 * Uses Waffo's Prompt Screening API
 * @param prompt - The user's input text to be screened
 * @returns Screening result indicating if content is safe
 */
export async function screenPrompt(prompt: string): Promise<PromptScreeningResult> {
  // Check if prompt screening is enabled
  if (process.env.WAFFO_PROMPT_SCREENING_ENABLED !== 'true') {
    // If disabled, allow all content (for development/testing)
    return { safe: true };
  }

  try {
    const client = getWaffoClient();

    // Call Waffo's content safety API
    // Note: The exact API method depends on the @waffo/pancake-ts SDK
    // This is a placeholder implementation - adjust based on actual SDK
    const response = await fetch('https://api.waffo.ai/v1/content-safety/scan-prompt', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.WAFFO_PRIVATE_KEY}`,
      },
      body: JSON.stringify({
        prompt,
        merchantId: process.env.WAFFO_MERCHANT_ID,
      }),
    });

    if (!response.ok) {
      console.error('Prompt screening API error:', response.status, response.statusText);
      // Fail open: allow content if screening service is unavailable
      // Log for monitoring but don't block legitimate orders
      return { safe: true, message: 'Screening service unavailable' };
    }

    const result = await response.json();

    // Parse the screening result
    // Adjust based on actual Waffo API response format
    if (result.flagged || result.unsafe) {
      return {
        safe: false,
        categories: result.categories || [],
        message: result.message || 'Content flagged as inappropriate',
      };
    }

    return { safe: true };
  } catch (error) {
    console.error('Prompt screening error:', error);
    // Fail open: allow content if screening service errors
    // This prevents blocking legitimate orders due to service issues
    return {
      safe: true,
      message: error instanceof Error ? error.message : 'Screening error',
    };
  }
}

/**
 * Validate order content before generation
 * Screens all user-provided text fields
 */
export async function validateOrderContent(orderData: {
  childName: string;
  achievement: string;
  petOrWish?: string;
  secondChildName?: string;
}): Promise<{ valid: boolean; message?: string }> {
  // Combine all text fields for screening
  const textsToScreen = [
    orderData.childName,
    orderData.achievement,
    orderData.petOrWish || '',
    orderData.secondChildName || '',
  ].filter(Boolean);

  // Screen each text field
  for (const text of textsToScreen) {
    const result = await screenPrompt(text);
    if (!result.safe) {
      return {
        valid: false,
        message: `Content screening failed: ${result.message || 'Inappropriate content detected'}`,
      };
    }
  }

  return { valid: true };
}
