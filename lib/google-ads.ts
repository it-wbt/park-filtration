export const googleAdsTagId = 'AW-17104297762';
const enquiryConversionLabel = '1QXXCNLpmqMcEKK--9s_';

type GoogleAdsWindow = Window & {
  gtag?: (
    command: 'event',
    event: 'conversion',
    parameters: { send_to: string; transaction_id: string },
  ) => void;
};

export function trackGoogleAdsEnquiry(requestId: string) {
  try {
    (window as GoogleAdsWindow).gtag?.('event', 'conversion', {
      send_to: `${googleAdsTagId}/${enquiryConversionLabel}`,
      transaction_id: requestId,
    });
  } catch {
    // A tracking failure must never turn a saved enquiry into a failed submission.
  }
}
