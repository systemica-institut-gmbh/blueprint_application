'use client';

import ButtonPrimary from '@blueprint/frontend/components/button/buttonPrimary';
import ButtonSecondary from '@blueprint/frontend/components/button/buttonSecondary';
import H2 from '@blueprint/frontend/components/h2/h2';
import H4 from '@blueprint/frontend/components/h3/h3';
import axiosInstance from '@blueprint/frontend/utils/axiosInstance';
import CustomSwitch from 'components/cookieBox/CustomSwitch';
import { Layout } from 'components/layout/layout';
import { themeColors } from 'constants/colorCodes';
import { useRouter } from 'next/router';
import { useState, Fragment } from 'react';

const essentialCookieCards = {
  cols: ['Cookie', 'Domain', 'Gültigkeit'],
  rows: [['XSRF-TOKEN', 'vwed.de', '1h']],
};

const externalCookieCards = {
  cols: ['Cookie', 'Domain', 'Gültigkeit', 'Action'],
  rows: [['Google Analytics', 'vwed.de', '1 Jahr(e) 1 Monat(e)']],
};

const SimpleShadowCard = ({ text }: { text: string }) => (
  <span className='bg-white shadow-[0px_0px_10px_0px_rgba(20,20,20,0.1)] p-3 md:p-4 rounded-lg text-PrimaryHoverBtnColor text-sm font-[500] text-nowrap'>
    {text}
  </span>
);

/**
 * The cookie management page that displays the cookie policy and allows users to manage their cookie preferences.
 *
 * @returns {JSX.Element} The rendered cookie management page.
 *
 */
const cookie = (): JSX.Element => {
  const router = useRouter();

  const [essentialCookiesVisible, setEssentialCookiesVisible] =
    useState(false);
  const [externalCookiesVisible, setExternalCookiesVisible] =
    useState(false);

  // called when a user selects an option
  const onCookieAcceptance = async (buttonId: string) => {
    try {
      if (buttonId === 'accept') {
        // set necessary cookies
        await axiosInstance.post('/cookie/set', {
          name: 'cookieConsent',
          value: 'true',
          maxAge: 31536000,
        });
      } else if (buttonId === 'reject') {
        // delete all cookies
        await axiosInstance.delete('/cookie/delete-all');
      }

      router.push('/');
    } catch (error) {
      console.error('Error in cookie acceptance:', error);
    }
  };

  const pageContent = [
    {
      title: 'Cookieeinstellungen',
      paragraphs: [
        <>
          Wir benötigen Ihre Zustimmung, bevor Sie unsere Website
          weiter besuchen können. Falls Sie unter 16 Jahre alt sind
          und Ihre Zustimmung zu freiwilligen Diensten geben möchten,
          müssen Sie Ihre Erziehungsberechtigten um Erlaubnis bitten.
        </>,
        <>
          Wir verwenden Cookies und andere Technologien auf unserer
          Website. Einige von ihnen sind essenziell, während andere
          uns helfen, diese Website und Ihre Erfahrung zu verbessern.
          Personenbezogene Daten können verarbeitet werden (z. B.
          IP-Adressen), z. B. für personalisierte Anzeigen und Inhalte
          oder Anzeigen- und Inhaltsmessung. Weitere Informationen
          über die Verwendung Ihrer Daten finden Sie in unserer
          Datenschutzerklärung. Sie können Ihre Auswahl jederzeit
          unter Einstellungen widerrufen oder anpassen.
        </>,
        <>
          Mit einem Klick auf Cookies akzeptieren, stimmen Sie der
          Verwendung aller Cookies zu.
        </>,
        <>
          <div className='flex flex-wrap gap-3 md:gap-4'>
            <ButtonPrimary
              type='button'
              text={'Akzeptieren'}
              onClick={() => onCookieAcceptance('accept')}
              classes='w-28'
            />
            <ButtonSecondary
              type='button'
              text={'Ablehnen'}
              onClick={() => onCookieAcceptance('reject')}
              classes='w-28'
            />
          </div>
        </>,
      ],
    },
    {
      title: 'Essenzielle Cookies',
      paragraphs: [
        <>
          Essenzielle Cookies ermöglichen grundlegende Funktionen und
          sind für die einwandfreie Funktion der Website erforderlich.
          Essenzielle Cookies sind dauerhaft aktiv und können nicht
          abgelehnt werden.
        </>,
        <>
          <ButtonPrimary
            type='button'
            text='Cookies anzeigen'
            onClick={() =>
              setEssentialCookiesVisible(!essentialCookiesVisible)
            }
          />
        </>,
        <>
          <div
            className={`tabs-container md:max-w-6xl mx-auto ${
              essentialCookiesVisible ? 'flex' : 'hidden'
            } gap-4 sm:gap-5 overflow-x-scroll no-scrollbar px-2 pb-5`}
          >
            {/* map over cookieCards and display rows in shadowboxes */}
            {essentialCookieCards.rows.map((tab, index) => (
              <Fragment key={index}>
                {tab.map((cell, index) => (
                  <div key={index} className='flex flex-col gap-3'>
                    <h5 className='text-[#363f4a] text-sm font-[500] md:font-semibold w-44'>
                      {essentialCookieCards.cols[index]}
                    </h5>
                    <SimpleShadowCard text={cell} />
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </>,
      ],
    },
    {
      type: 'paragraph',
      title: 'Externe Cookies',
      paragraphs: [
        <>
          Cookies oder andere Inhalte von Drittanbietern wie Video-
          und/oder Social-Media-Plattformen sind standardmäßig
          blockiert. Die von uns verwendeten Externen Cookies können
          Sie individuell oder allgemein akzeptieren.
        </>,
        <>
          <ButtonPrimary
            type='button'
            text='Cookies anzeigen'
            onClick={() =>
              setExternalCookiesVisible(!externalCookiesVisible)
            }
          />
        </>,
        <>
          <div
            className={`tabs-container md:max-w-6xl mx-auto ${
              externalCookiesVisible ? 'flex' : 'hidden'
            } gap-4 sm:gap-5 overflow-x-scroll no-scrollbar px-2 pb-5`}
          >
            {/* map over cookieCards and display rows in shadowboxes */}
            {externalCookieCards.rows.map((tab, index) => (
              <Fragment key={index}>
                {tab.map((cell, index) => (
                  <div key={index} className='flex flex-col gap-3'>
                    <h5 className='text-[#363f4a] text-sm font-[500] md:font-semibold w-44'>
                      {externalCookieCards.cols[index]}
                    </h5>
                    <SimpleShadowCard text={cell} />
                  </div>
                ))}

                <div key={index} className='flex flex-col gap-3'>
                  <h5 className='text-[#363f4a] text-sm font-[500] md:font-semibold w-20'>
                    {externalCookieCards.cols[3]}
                  </h5>
                  <CustomSwitch />
                </div>
              </Fragment>
            ))}
          </div>
        </>,
      ],
    },
  ];

  return (
    <Layout>
      <div className='mb-16 space-y-12'>
        {pageContent.map((section, index) => (
          <div key={index} className='mt-8 md:mt-12 space-y-4'>
            <H4 text={section.title} />
            {section.paragraphs.map((paragraph, index) => (
              <div
                key={index}
                className='space-y-10'
                style={{ color: themeColors.color707070 }}
              >
                {paragraph}
              </div>
            ))}
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default cookie;
