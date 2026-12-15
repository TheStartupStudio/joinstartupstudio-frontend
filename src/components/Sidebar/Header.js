import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import AcademyLogo from '../../assets/images/academy-icons/academy-logo.png'

import { useDispatch, useSelector } from 'react-redux'
import { collapseTrue, toggleCollapse } from '../../redux/sidebar/Actions'
import {
  fetchOrganizationBranding,
  loadOrganizationBrandingFromCache
} from '../../redux'
import { preloadImage } from '../../utils/preloadImage'
import CloseBtn from '../../assets/images/academy-icons/svg/icons8-close (1).svg'

const Header = (props) => {
  const isCollapsed = useSelector((state) => state.sidebar.isCollapsed)
  const organizationLogo = useSelector(
    (state) => state.organizationBranding?.logo
  )
  const organizationBanner = useSelector(
    (state) => state.organizationBranding?.banner
  )
  const dispatch = useDispatch()
  const isDefaultLogo = !organizationLogo
  const user = useSelector((state) => state.user?.user?.user)
  const userRole = user?.role_id || parseInt(localStorage.getItem('role'))

  useEffect(() => {
    dispatch(loadOrganizationBrandingFromCache())
    const domain = window.location.hostname || ''
    if (domain) {
      dispatch(fetchOrganizationBranding(domain))
    }
  }, [dispatch])

  useEffect(() => {
    if (organizationLogo) preloadImage(organizationLogo)
    if (organizationBanner) preloadImage(organizationBanner)
  }, [organizationLogo, organizationBanner])

  const getDashboardPath = () => {
    if (userRole === 2 || userRole === 3) {
      return '/admin-dashboard'
    }
    return '/dashboard'
  }

  return (
    <div
      className='sidebar-header d-flex justify-content-between gap-3'
      style={{ justifyContent: isCollapsed ? 'space-between' : undefined }}
      onClick={() => props.hideHeaderIcons?.()}
    >
      <div className='d-flex gap-1 align-items-center'>
        <NavLink
          className='sidebar-brand-link d-flex align-items-center'
          to={getDashboardPath()}
          onClick={() => dispatch(collapseTrue())}
        >
          {isCollapsed || isDefaultLogo ? (
            <>
              {/* Same lightbulb image + size whether open or closed */}
              <img
                className='sidebar-bulb-icon'
                src={organizationLogo || AcademyLogo}
                alt='logo'
                style={{ marginLeft: isCollapsed ? 0 : undefined }}
              />
              {!isCollapsed && isDefaultLogo && (
                <div className='sidebar-brand-text'>
                  <span className='sidebar-brand-text__eyebrow'>THE</span>
                  <span className='sidebar-brand-text__title'>
                    Startup
                    <br />
                    Studio
                  </span>
                  <span className='sidebar-brand-text__tagline'>
                    BY LEARN TO START®
                  </span>
                </div>
              )}
            </>
          ) : (
            <img
              src={organizationBanner || AcademyLogo}
              alt='banner'
              style={{ width: '100%' }}
            />
          )}
        </NavLink>
      </div>

      <img
        src={CloseBtn}
        alt='close-btn'
        className='menu-icon-cie self-start-tab cursor-pointer'
        onClick={() => dispatch(toggleCollapse())}
      />
    </div>
  )
}

export default Header
