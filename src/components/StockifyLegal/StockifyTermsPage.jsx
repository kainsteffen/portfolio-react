import React from "react";
import styled from "styled-components";

const Container = styled.main`
  max-width: 780px;
  margin: 0 auto;
  padding: 64px 24px 96px;
  color: #e6e6e6;
  line-height: 1.7;
  font-family: inherit;
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 8px;
  color: #ffffff;
`;

const Updated = styled.p`
  font-size: 0.9rem;
  color: #9e9e9e;
  margin-bottom: 32px;
`;

const SectionTitle = styled.h2`
  font-size: 1.25rem;
  margin-top: 28px;
  margin-bottom: 10px;
  color: #ffffff;
`;

const Paragraph = styled.p`
  margin-bottom: 14px;
`;

export default function StockifyTermsPage() {
  return (
    <Container>
      <Title>Stockify — Terms of Service</Title>
      <Updated>Last updated: December 20, 2026</Updated>

      <Paragraph>
        By downloading or using Stockify (&quot;the App&quot;), you agree to these Terms of
        Service. If you do not agree, please do not use the App.
      </Paragraph>

      <SectionTitle>1. Informational Purposes Only (Not Financial Advice)</SectionTitle>
      <Paragraph>
        Stockify provides market data, charts, and AI-generated summaries for informational and
        educational purposes only. Nothing in the App constitutes financial, investment, legal, or
        tax advice. You are solely responsible for your own investment decisions.
      </Paragraph>

      <SectionTitle>2. Subscriptions &amp; Auto-Renewal</SectionTitle>
      <Paragraph>
        Paid features and subscriptions are billed through your Apple App Store or Google Play
        account at confirmation of purchase. Subscriptions automatically renew unless canceled at
        least 24 hours before the end of the current billing period. Your account will be charged
        for renewal within 24 hours prior to the end of the current period. You can manage or
        cancel your subscriptions at any time in your App Store or Google Play Account Settings.
        Any unused portion of a free trial period, if offered, is forfeited when you purchase a
        subscription.
      </Paragraph>

      <SectionTitle>3. License &amp; Acceptable Use</SectionTitle>
      <Paragraph>
        You are granted a limited, non-exclusive, non-transferable license to use the App for
        personal, non-commercial use on devices you own or control, subject to the applicable
        App Store or Google Play terms. You agree not to misuse the App, attempt to
        reverse-engineer or disrupt its services, or scrape data in an automated manner.
      </Paragraph>

      <SectionTitle>4. Disclaimer of Warranties &amp; Limitation of Liability</SectionTitle>
      <Paragraph>
        The App is provided &quot;as is&quot; without warranties of any kind. Market data may be
        delayed or inaccurate. To the maximum extent permitted by law, we are not liable for any
        losses or damages arising from your use of the App.
      </Paragraph>

      <SectionTitle>5. App Store &amp; Play Store Terms</SectionTitle>
      <Paragraph>
        These Terms are between you and Khanh Steffen, not Apple Inc. or Google LLC. Apple and
        Google have no obligation to furnish any maintenance or support services for the App. In
        the event of any failure of the App to conform to any applicable warranty, you may notify
        Apple (for iOS) for a refund of the purchase price, if applicable; to the maximum extent
        permitted by law, Apple has no other warranty obligation. Apple and its subsidiaries are
        third-party beneficiaries of these Terms and may enforce them against you.
      </Paragraph>

      <SectionTitle>6. Contact</SectionTitle>
      <Paragraph>
        For questions regarding these Terms, contact Khanh Steffen at{" "}
        <a href="mailto:contact@khanhsteffen.de" style={{ color: "#b39ddb" }}>
          contact@khanhsteffen.de
        </a>
        .
      </Paragraph>
    </Container>
  );
}
