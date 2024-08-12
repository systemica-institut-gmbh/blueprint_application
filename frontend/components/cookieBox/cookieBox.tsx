'use client';

import React from 'react';
import { hasCookie, getCookies } from 'cookies-next';

import CookieBoxComp from '@blueprint/frontend/components/cookieBox/cookieBox';
import { themeColors } from 'constants/colorCodes';
import axiosInstance from '@blueprint/frontend/utils/axiosInstance';

const SAMPLE_COOKIES = [
  {
    name: 'cookie1',
    value: 'cookie1 value',
    maxAge: 60 * 60 * 24 * 365,
  },
  {
    name: 'cookie2',
    value: 'cookie2 value',
  },
];

/**
 * CookieBox component for displaying and managing cookie consent.
 *
 * @returns {JSX.Element} The rendered CookieBox component.
 */

const CookieBox: React.FC = (): JSX.Element => {
  const [isVisible, setIsVisible] = React.useState(true);
  const [isDismissed, setIsDismissed] = React.useState(false);

  // cancel cookie box if user has already accepted cookies
  React.useEffect(() => {
    if (hasCookie('cookieConsent')) {
      setIsVisible(false);
      setIsDismissed(true);
    }
  }, [isVisible, isDismissed]);

  const cookies = getCookies();
  console.log('All cookies:', cookies);

  const title = 'Cookie Consent';
  const themeColor = themeColors.PrimaryBtnColor;

  const userOptionsButtons = [
    { text: 'Accept All', id: 'accept' },
    { text: 'Reject', id: 'reject' },
  ];

  const footerLinks = [
    { text: 'Privacy Policy', href: '/privacy-policy' },
    { text: 'Cookie Policy', href: '/cookie-policy' },
  ];

  const textContent = (
    <>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae
        laudantium consectetur quo dignissimos vitae magni error
        doloremque, adipisci reprehenderit inventore vero eum libero
        earum assumenda debitis ea quis aliquid. Est totam explicabo
        excepturi dolor labore corrupti aspernatur placeat nihil
        incidunt voluptate. Aperiam, quis. Ipsa harum, numquam velit
        magni id ea laboriosam nam, quas distinctio vero sint
        cupiditate earum incidunt fuga accusantium facere illum
        doloremque corporis rerum placeat tempore! Perspiciatis
        quisquam consectetur illo sint molestiae adipisci.
      </p>
      <p>
        Debitis repudiandae expedita a? Quae cupiditate sint sequi
        officiis ad facere nulla corporis dicta consectetur odit
        veniam quisquam, eaque adipisci, eveniet nesciunt maxime
        voluptatem dignissimos! Consectetur delectus id cumque
        exercitationem animi, fugit voluptatem nemo dignissimos
        adipisci!
      </p>
    </>
  );

  const onCookieAcceptance = async (buttonId: string) => {
    console.log('Cookie acceptance:', buttonId);
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;

    try {
      if (buttonId === 'accept') {
        // set necessary cookies
        await axiosInstance.post('/cookie/set-necessary', {
          cookies: SAMPLE_COOKIES,
        });
      } else if (buttonId === 'reject') {
        // delete all cookies
        await axiosInstance.delete('/cookie/delete-all');
      }

      setIsVisible(false);

      // slow down the dismissal animation
      setTimeout(() => {
        setIsDismissed(true);
      }, 400);
    } catch (error) {
      console.error('Error in cookie acceptance:', error);
    }
  };

  return (
    <CookieBoxComp
      title={title}
      textContent={textContent}
      userOptionsButtons={userOptionsButtons}
      onCookieAcceptance={onCookieAcceptance}
      isVisible={isVisible}
      isDismissed={isDismissed}
      footerLinks={footerLinks}
      themeColor={themeColor}
    />
  );
};

export default CookieBox;
