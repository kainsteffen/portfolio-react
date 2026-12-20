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

const List = styled.ul`
  margin-left: 20px;
  margin-bottom: 14px;
`;

export default function StockifyPrivacyPage() {
  return (
    <Container>
      <Title>Stockify — Privacy Policy</Title>
      <Updated>Last updated: December 20, 2026</Updated>

      <Paragraph>
        Stockify (&quot;we&quot;, &quot;our&quot;, or &quot;the App&quot;) respects your privacy.
        This Privacy Policy explains what information is collected, how it is used, and your
        rights when using the Stockify mobile application.
      </Paragraph>

      <SectionTitle>1. Information We Collect</SectionTitle>
      <List>
        <li>
          <strong>Account &amp; Profile Data:</strong> If you create an account, we store your
          authentication details (such as email address and user ID) via Supabase.
        </li>
        <li>
          <strong>Portfolio &amp; Watchlist Data:</strong> Watchlists, tracked tickers, and
          preferences you save in the App.
        </li>
        <li>
          <strong>Subscription &amp; Purchase Status:</strong> In-app purchase and subscription
          entitlements processed through Apple App Store / Google Play and RevenueCat. We do not
          store your payment card details.
        </li>
        <li>
          <strong>Diagnostics &amp; App Preferences:</strong> Local preferences (such as theme
          mode) stored on your device.
        </li>
      </List>

      <SectionTitle>2. How We Use Information</SectionTitle>
      <Paragraph>
        We use your information solely to provide, maintain, and improve Stockify—including
        syncing your watchlists, displaying market data, managing subscriptions, and providing
        AI-assisted insights when requested.
      </Paragraph>

      <SectionTitle>3. Third-Party Services</SectionTitle>
      <Paragraph>
        Stockify relies on trusted third-party infrastructure providers (such as Supabase for
        authentication/storage, RevenueCat for subscription management, and market data / AI APIs)
        strictly to deliver app functionality.
      </Paragraph>

      <SectionTitle>4. Data Retention &amp; Account Deletion</SectionTitle>
      <Paragraph>
        We retain your personal data only as long as your account is active or as needed to
        provide the App. You may delete your account and associated data directly within the App
        (Account Settings &rarr; Delete Account) or by emailing{" "}
        <a href="mailto:contact@khanhsteffen.de" style={{ color: "#b39ddb" }}>
          contact@khanhsteffen.de
        </a>
        . Deletion requests are processed promptly.
      </Paragraph>

      <SectionTitle>5. Children&apos;s Privacy</SectionTitle>
      <Paragraph>
        Stockify is not directed to children under the age of 13 (or the applicable minimum age in
        your jurisdiction), and we do not knowingly collect personal information from children.
      </Paragraph>

      <SectionTitle>6. Changes to This Policy</SectionTitle>
      <Paragraph>
        We may update this Privacy Policy from time to time. Any changes will be posted on this
        page with an updated &quot;Last updated&quot; date.
      </Paragraph>

      <SectionTitle>7. Contact</SectionTitle>
      <Paragraph>
        Data Controller: Khanh Steffen. If you have questions about this Privacy Policy or your
        data rights, please contact{" "}
        <a href="mailto:contact@khanhsteffen.de" style={{ color: "#b39ddb" }}>
          contact@khanhsteffen.de
        </a>
        .
      </Paragraph>
    </Container>
  );
}
