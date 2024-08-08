import React from 'react';

import CookieBoxComp from '@blueprint/frontend/components/cookieBox/cookieBox';

/**
 * CookieBox component for displaying and managing cookie consent.
 *
 * @returns {JSX.Element} The rendered CookieBox component.
 */

const CookieBox: React.FC = (): JSX.Element => {
  const title = 'Cookie Consent';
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

  const userOptionsButtons = [
    { text: 'Accept All', id: 'accept' },
    { text: 'Reject', id: 'reject' },
  ];

  const onCookieAcceptance = (buttonId: string) => {
    console.log('Cookie acceptance:', buttonId);
  };

  const isVisible = true;
  const isDismissed = false;
  const footerLinks = [
    { text: 'Privacy Policy', href: '/privacy-policy' },
    { text: 'Cookie Policy', href: '/cookie-policy' },
  ];
  const themeColor = '#D91A32';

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
