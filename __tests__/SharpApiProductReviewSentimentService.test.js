const { SharpApiProductReviewSentimentService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiProductReviewSentimentService', () => {
  test('posts the review to /ecommerce/review_sentiment and returns the status URL', async () => {
    const service = new SharpApiProductReviewSentimentService('test-api-key');
    const response = { data: { status_url: 'https://sharpapi.com/api/v1/ecommerce/review_sentiment/job/status/abc' } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.productReviewSentiment('Great quality, but shipping took two weeks.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/review_sentiment', {
      content: 'Great quality, but shipping took two weeks.',
    });
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiProductReviewSentimentService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-product-review-sentiment/${version}`);
  });
});
