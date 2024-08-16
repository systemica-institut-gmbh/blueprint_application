import { useEffect, useState } from 'react';
import { styled, Switch, SwitchProps } from '@mui/material';
import { getCookie } from 'cookies-next';
import axiosInstance from '@blueprint/frontend/utils/axiosInstance';
import { themeColors } from 'constants/colorCodes';

const IOSSwitch = styled((props: SwitchProps) => (
  <Switch
    focusVisibleClassName='.Mui-focusVisible'
    disableRipple
    {...props}
  />
))(({ theme }) => ({
  width: 54,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(27px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: themeColors.PrimaryBtnColor,
        opacity: 1,
        border: 0,
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5,
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: themeColors.PrimaryBtnColor,
      border: '6px solid #fff',
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color:
        theme.palette.mode === 'light'
          ? theme.palette.grey[100]
          : theme.palette.grey[600],
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: theme.palette.mode === 'light' ? 0.7 : 0.3,
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22,
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor:
      theme.palette.mode === 'light' ? '#E9E9EA' : '#39393D',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500,
    }),
  },
}));

const CustomSwitch = () => {
  const [hasAcceptedGoogleAnalytics, setHasAcceptedGoogleAnalytics] =
    useState(false);

  useEffect(() => {
    getCookie('cookieConsent') === 'true' &&
      setHasAcceptedGoogleAnalytics(true);
  }, []);

  const switchChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setHasAcceptedGoogleAnalytics(e.target.checked);

    if (e.target.checked) {
      axiosInstance.post('/cookie/set', {
        name: 'cookieConsent',
        value: 'true',
        maxAge: 31536000,
      });
    } else {
      axiosInstance.delete('/cookie/delete-all');
    }
  };

  return (
    <span
      className='flex items-center gap-2 h-full'
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <IOSSwitch
        id='my-switch'
        checked={hasAcceptedGoogleAnalytics}
        onChange={switchChangeHandler}
      />
    </span>
  );
};

export default CustomSwitch;
