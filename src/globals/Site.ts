import { iconField } from 'payload-icon-picker'
import type { GlobalConfig } from 'payload'
import { anyone } from '../access/anyone'
import { defaultFeatureIcons } from '../lib/default-feature-icons'
import { defaultSocialIcons } from '../lib/default-social-icons'

export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Website',
  access: { read: anyone },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Algemeen',
          fields: [
            {
              name: 'siteTitle',
              type: 'text',
              label: 'Titel van de website',
              required: true,
              defaultValue: 'Thunderball - KSA Izegem',
            },
            {
              name: 'siteDescription',
              type: 'textarea',
              label: 'Omschrijving (zoekmachines)',
              defaultValue: 'Thunderball is een jaarlijks evenement georganiseerd door KSA Izegem.',
            },
            {
              name: 'shareImage',
              type: 'upload',
              label: 'Afbeelding bij delen',
              relationTo: 'media',
              admin: { description: 'Leeg: de hero-afbeelding wordt gebruikt.' },
            },
          ],
        },
        {
          label: 'Menu',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              label: 'Logo',
              relationTo: 'media',
              admin: { description: 'Leeg: het standaardlogo wordt gebruikt.' },
            },
            { name: 'navHome', type: 'text', label: 'Menu: home', required: true, defaultValue: 'Home' },
            {
              name: 'navInfo',
              type: 'text',
              label: 'Menu: praktische info',
              required: true,
              defaultValue: 'Praktisch',
            },
            { name: 'navHistory', type: 'text', label: 'Menu: verhaal', required: true, defaultValue: 'Geschiedenis' },
            {
              name: 'navStandings',
              type: 'text',
              label: 'Menu: tussenstand',
              required: true,
              defaultValue: 'Tussenstand',
            },
          ],
        },
        {
          label: 'Hero',
          fields: [
            { name: 'heroTitle', type: 'text', label: 'Titel', required: true, defaultValue: 'Thunderball' },
            { name: 'organisation', type: 'text', label: 'Organisatie', defaultValue: 'KSA Izegem' },
            {
              name: 'heroText',
              type: 'textarea',
              label: 'Introtekst',
              defaultValue: 'Verzamel je ploeg van 5 tot 8 spelers en strijd mee voor de beker.',
            },
            { name: 'heroImage', type: 'upload', relationTo: 'media' },
            {
              name: 'date',
              type: 'text',
              label: 'Datum',
              admin: { description: 'De tekst boven de titel.' },
            },
            {
              name: 'eventStart',
              type: 'date',
              label: 'Start van het evenement',
              admin: {
                date: { pickerAppearance: 'dayAndTime', displayFormat: 'dd/MM/yyyy HH:mm', timeFormat: 'HH:mm' },
                description:
                  'Vanaf dit moment verwijst de knop naar de tussenstand in plaats van de inschrijving. Ook gebruikt door zoekmachines.',
              },
            },
            {
              name: 'locationName',
              type: 'text',
              label: 'Locatie: naam',
              admin: { description: 'Voor zoekmachines.' },
            },
            { name: 'locationStreet', type: 'text', label: 'Locatie: straat en nummer' },
            { name: 'locationPostalCode', type: 'text', label: 'Locatie: postcode' },
            { name: 'locationCity', type: 'text', label: 'Locatie: gemeente' },
            { name: 'registrationLink', type: 'text', label: 'Registratielink' },
            {
              name: 'registrationLabel',
              type: 'text',
              label: 'Tekst op de inschrijfknop',
              required: true,
              defaultValue: 'Schrijf je ploeg in',
            },
            {
              name: 'standingsButtonLabel',
              type: 'text',
              label: 'Tekst op de knop na de start',
              required: true,
              defaultValue: 'Bekijk de tussenstand',
            },
          ],
        },
        {
          label: 'Praktische info',
          fields: [
            {
              name: 'featuresTitle',
              type: 'text',
              label: 'Titel boven praktische info',
              defaultValue: 'Praktische Informatie',
            },
            {
              name: 'features',
              type: 'array',
              label: 'Praktische info',
              fields: [
                iconField({
                  name: 'icon',
                  label: 'Icoon',
                  required: true,
                  displayMode: 'drawer',
                  closeOnSelect: true,
                  admin: { position: 'main' },
                }),
                { name: 'title', type: 'text', label: 'Titel', required: true },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Omschrijving',
                  required: true,
                },
              ],
              defaultValue: [
                {
                  icon: defaultFeatureIcons.football,
                  title: 'Spelregels',
                  description:
                    'Iedere ploeg bestaat uit minimaal 5 en maximaal 8 spelers. Deelnemers moeten minimaal 16 jaar oud zijn.',
                },
                {
                  icon: defaultFeatureIcons.trophy,
                  title: 'Competities',
                  description: 'Er worden afzonderlijke competities georganiseerd voor mannen en vrouwen.',
                },
                {
                  icon: defaultFeatureIcons.beer,
                  title: 'Voor supporters',
                  description:
                    'Ook supporters maken kans op prijzen! Er is een beker voor de meest enthousiaste supportersgroep en een zuipbeker voor de dorstigste ploeg.',
                },
              ],
            },
          ],
        },
        {
          label: 'Verhaal',
          fields: [
            { name: 'storyLabel', type: 'text', label: 'Kopje boven het verhaal', defaultValue: 'Ons Verhaal' },
            {
              name: 'storyTitle',
              type: 'text',
              label: 'Verhaaltitel',
              defaultValue: 'Van Interne Traditie tot Publiek Evenement',
            },
            {
              name: 'story',
              type: 'textarea',
              label: 'Verhaal',
              defaultValue:
                'Thunderball begon als een kleinschalig evenement, georganiseerd door onze Hernieuwers (+16-werking) van KSA Izegem. Wat ooit een interne traditie was, is nu uitgegroeid tot een groot publiek evenement. Voor de allereerste keer nodigen we iedereen uit om mee te doen aan deze unieke ervaring. Samen brengen we de spanning en passie van Thunderball naar een breder publiek!',
            },
            {
              name: 'storyImage',
              type: 'upload',
              label: 'Verhaalafbeelding',
              relationTo: 'media',
            },
          ],
        },
        {
          label: 'Sponsors & footer',
          fields: [
            {
              name: 'sponsorsTitle',
              type: 'text',
              label: 'Titel boven sponsors',
              defaultValue: 'Met dank aan onze sponsors!',
            },
            {
              name: 'footerDescription',
              type: 'textarea',
              label: 'Footer: korte omschrijving',
              defaultValue: 'Thunderball is een jaarlijks evenement georganiseerd door KSA Izegem.',
            },
            {
              name: 'footerMenuTitle',
              type: 'text',
              label: 'Footer: titel boven het menu',
              required: true,
              defaultValue: 'Menu',
            },
            {
              name: 'footerLocationTitle',
              type: 'text',
              label: 'Footer: titel boven de locatie',
              required: true,
              defaultValue: 'Waar en wanneer',
              admin: { description: 'Datum en locatie komen uit het tabblad Hero.' },
            },
            {
              name: 'footerSocialTitle',
              type: 'text',
              label: 'Footer: titel boven de sociale media',
              required: true,
              defaultValue: 'Volg ons',
            },
            {
              name: 'socialLinks',
              type: 'array',
              label: 'Sociale media',
              labels: { singular: 'Link', plural: 'Links' },
              fields: [
                iconField({
                  name: 'icon',
                  label: 'Icoon',
                  required: true,
                  displayMode: 'drawer',
                  closeOnSelect: true,
                  admin: { position: 'main' },
                }),
                { name: 'label', type: 'text', label: 'Naam', required: true },
                { name: 'url', type: 'text', label: 'URL', required: true },
              ],
              defaultValue: [
                {
                  icon: defaultSocialIcons.instagram,
                  label: 'Instagram',
                  url: 'https://www.instagram.com/thunderball_2026',
                },
                { icon: defaultSocialIcons.facebook, label: 'Facebook', url: 'https://fb.me/e/5qUhkqeeo' },
              ],
            },
            // Replaced by socialLinks. Kept so that the migration can copy their values.
            {
              name: 'instagramUrl',
              type: 'text',
              defaultValue: 'https://www.instagram.com/thunderball_2026',
              admin: { hidden: true },
            },
            { name: 'facebookUrl', type: 'text', defaultValue: 'https://fb.me/e/5qUhkqeeo', admin: { hidden: true } },
            { name: 'footerText', type: 'text', label: 'Footertekst', defaultValue: '© Website door' },
            { name: 'footerLinkLabel', type: 'text', label: 'Footerlink: tekst', defaultValue: 'Lukas Olivier' },
            {
              name: 'footerLinkUrl',
              type: 'text',
              label: 'Footerlink: URL',
              defaultValue: 'https://www.lukasolivier.be',
            },
          ],
        },
        {
          label: 'Tussenstand',
          fields: [
            {
              name: 'standingsTitle',
              type: 'text',
              label: 'Paginatitel',
              required: true,
              defaultValue: 'Tussenstand',
            },
            {
              name: 'standingsDescription',
              type: 'textarea',
              label: 'Omschrijving (zoekmachines)',
              defaultValue:
                'Bekijk het wedstrijdschema, de uitslagen en de tussenstand van Thunderball, het evenement van KSA Izegem.',
              admin: { description: 'Leeg: de omschrijving van de website wordt gebruikt.' },
            },
            {
              name: 'showDisclaimer',
              type: 'checkbox',
              label: 'Toon disclaimer',
            },
            {
              name: 'disclaimerText',
              type: 'textarea',
              label: 'Disclaimertekst',
              defaultValue: 'Let op: Dit schema kan nog wijzigen zolang de inschrijvingen open zijn.',
            },
            { name: 'scheduleTitle', type: 'text', label: 'Titel boven het schema', defaultValue: 'Planning' },
            {
              name: 'liveOnLabel',
              type: 'text',
              label: 'Knop: live updates aan',
              required: true,
              defaultValue: 'Live updates aan',
              admin: { hidden: true },
            },
            {
              name: 'liveOffLabel',
              type: 'text',
              label: 'Knop: live updates uit',
              required: true,
              defaultValue: 'Live updates uit',
              admin: { hidden: true },
            },
            {
              name: 'allPoolsLabel',
              type: 'text',
              label: 'Filter: alle wedstrijden',
              required: true,
              defaultValue: 'Alle',
            },
            {
              name: 'knockoutLabel',
              type: 'text',
              label: 'Filter: knock-out',
              required: true,
              defaultValue: 'Knock-out',
            },
            {
              name: 'timeHeading',
              type: 'text',
              label: 'Kolom: tijd',
              required: true,
              defaultValue: 'Tijd',
              admin: { hidden: true },
            },
            {
              name: 'poolHeading',
              type: 'text',
              label: 'Kolom: pool',
              required: true,
              defaultValue: 'Pool',
              admin: { hidden: true },
            },
            {
              name: 'team1Heading',
              type: 'text',
              label: 'Kolom: team 1',
              required: true,
              defaultValue: 'Team 1',
              admin: { hidden: true },
            },
            {
              name: 'team2Heading',
              type: 'text',
              label: 'Kolom: team 2',
              required: true,
              defaultValue: 'Team 2',
              admin: { hidden: true },
            },
            {
              name: 'scoreHeading',
              type: 'text',
              label: 'Kolom: score',
              required: true,
              defaultValue: 'Score',
              admin: { hidden: true },
            },
            { name: 'fieldHeading', type: 'text', label: 'Woord voor veld', required: true, defaultValue: 'Veld' },
            {
              name: 'teamPickerLabel',
              type: 'text',
              label: 'Ploegkeuze: titel',
              required: true,
              defaultValue: 'Kies je ploeg',
            },
            {
              name: 'noTeamLabel',
              type: 'text',
              label: 'Ploegkeuze: geen ploeg',
              required: true,
              defaultValue: 'Geen ploeg gekozen',
            },
            {
              name: 'nextMatchLabel',
              type: 'text',
              label: 'Mijn ploeg: volgende wedstrijd',
              required: true,
              defaultValue: 'Volgende wedstrijd',
            },
            {
              name: 'versusLabel',
              type: 'text',
              label: 'Mijn ploeg: woord voor de tegenstander',
              required: true,
              defaultValue: 'tegen',
            },
            {
              name: 'myDayTitle',
              type: 'text',
              label: 'Mijn ploeg: titel boven de wedstrijden',
              required: true,
              defaultValue: 'Jouw dag',
            },
            {
              name: 'positionLabel',
              type: 'text',
              label: 'Mijn ploeg: woord voor de stand',
              required: true,
              defaultValue: 'Stand',
            },
            { name: 'pointsSuffix', type: 'text', label: 'Afkorting voor punten', required: true, defaultValue: 'ptn' },
          ],
        },
      ],
    },
  ],
}
