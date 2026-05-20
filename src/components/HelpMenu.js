import React from 'react';
import { useLocation } from 'react-router-dom';
import './HelpMenu.css';

const normalizeBaseRoute = (route) => {
  const value = (route || '').trim();
  if (!value) return '';
  const withLeadingSlash = value.startsWith('/') ? value : `/${value}`;
  const normalized = withLeadingSlash.replace(/\/+$/, '');
  return normalized || '/';
};

const HelpMenu = ({ basename }) => {
  const location = useLocation();
  const currentBaseRoute = normalizeBaseRoute(basename);
  const homepageBaseRoute = normalizeBaseRoute(window.__DOCUMENTATION_HOMEPAGE_BASEROUTE__ || basename || '/');
  const isHomePage = currentBaseRoute === homepageBaseRoute && location.pathname === '/';
  const helpTopicsHref = homepageBaseRoute || '/';

  return (
    <div>
      <div className="small-menu">
        <p>
          <i className="i-home brand-text" aria-hidden="true"></i>&nbsp;
          <a href={helpTopicsHref} className={isHomePage ? 'small-menu__link-disabled' : ''}>Help Topics</a>
          <span className="divider">|</span>

          <i className="fa fa-question-circle brand-text" aria-hidden="true"></i>&nbsp;
          <a href="/docs/general-help/website-faq">FAQs</a>
          <span className="divider">|</span>

          <i className="i-book brand-text" aria-hidden="true"></i>&nbsp;
          <a href="/docs/general-help/glossary">Glossary</a>
        </p>
      </div>
    </div>
  );
};

export default HelpMenu;
