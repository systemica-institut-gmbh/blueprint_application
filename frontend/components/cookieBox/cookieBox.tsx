'use client';

import React from 'react';
import { hasCookie } from 'cookies-next';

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

const cookieBoxData = {
  title: 'Cookie Consent',
  themeColor: themeColors.PrimaryBtnColor,
  userOptionsButtons: [
    { text: 'Accept All', id: 'accept' },
    { text: 'Reject', id: 'reject' },
  ],
  footerLinks: [
    { text: 'Privacy Policy', href: '/privacy-policy' },
    { text: 'Cookie Policy', href: '/cookie-policy' },
  ],
  textContent: (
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
  ),
};

/**
 * CookieBox component for displaying and managing cookie consent.
 *
 * @returns {JSX.Element} The rendered CookieBox component.
 */

const CookieBox: React.FC = (): JSX.Element => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isDismissed, setIsDismissed] = React.useState(false);

  // load the cookie box after a second
  React.useEffect(() => {
    setTimeout(() => {
      setIsVisible(true);
    }, 1000);
  }, []);

  // cancel cookie box if user has already accepted cookies
  React.useEffect(() => {
    if (hasCookie('cookieConsent')) {
      setIsVisible(false);
      setIsDismissed(true);
    }
  }, [isVisible, isDismissed]);

  // called when a user selects an option
  const onCookieAcceptance = async (buttonId: string) => {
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
      }, 500);
    } catch (error) {
      console.error('Error in cookie acceptance:', error);
    }
  };

  return (
    <CookieBoxComp
      title={cookieBoxData.title}
      textContent={cookieBoxData.textContent}
      userOptionsButtons={cookieBoxData.userOptionsButtons}
      onCookieAcceptance={onCookieAcceptance}
      isVisible={isVisible}
      isDismissed={isDismissed}
      footerLinks={cookieBoxData.footerLinks}
      themeColor={cookieBoxData.themeColor}
      />
  );
};

export default CookieBox;
