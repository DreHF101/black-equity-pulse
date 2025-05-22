
export const NextSteps = () => {
  return (
    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-medium mb-4">What happens next?</h3>
      <ol className="space-y-3 list-decimal list-inside text-gray-600">
        <li>Our investment committee will review your application within 3 business days</li>
        <li>You'll receive an email confirmation with investment details and next steps</li>
        <li>For amounts over $1,000, we'll schedule a brief consultation call</li>
        <li>Once approved, you'll receive secure payment instructions</li>
        <li>After funding, you'll get access to our investor portal with project updates</li>
      </ol>
      
      <div className="mt-6 text-center">
        <p className="text-gray-500">
          Questions? Contact our investment team at{" "}
          <span className="text-green-700">invest@blackequitypulse.org</span>
        </p>
      </div>
    </div>
  );
};
