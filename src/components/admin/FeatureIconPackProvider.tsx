'use client'

import { IconPackProvider } from 'payload-icon-picker/client'
import type { ReactNode } from 'react'
import * as FontAwesomeIcons from 'react-icons/fa'
import { featureIcons } from '../../lib/feature-icons'

const icons = { ...featureIcons, ...FontAwesomeIcons }

export const FeatureIconPackProvider = ({ children }: { children: ReactNode }) => (
  <IconPackProvider icons={icons}>{children}</IconPackProvider>
)
