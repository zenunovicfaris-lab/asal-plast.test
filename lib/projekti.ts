export type Kategorija = 'Aluminijske ograde' | 'PVC stolarija' | 'Vrata' | 'Zebra zavjese'

export interface Projekt {
  id: string
  naziv: string
  kategorija: Kategorija
  opis: string
  cover: string
  slike: string[]
}

const projekti: Projekt[] = [
  {
    id: 'ograde-01',
    naziv: 'Aluminijska ograda — stambeni kompleks',
    kategorija: 'Aluminijske ograde',
    opis: 'Ugradnja precizno rezanih aluminijskih profila s antikorozivnom zaštitom i mat anodizacijom.',
    cover: '/images/Alu Ograde/ograda.jpg',
    slike: [
      '/images/Alu Ograde/ograda.jpg',
      '/images/Alu Ograde/ograda1.jpg',
      '/images/Alu Ograde/ograda2.jpg',
      '/images/Alu Ograde/ograda3.jpg',
      '/images/Alu Ograde/ograda4.jpg',
      '/images/Alu Ograde/ograda5.jpg',
      '/images/Alu Ograde/ograda6.jpg',
      '/images/Alu Ograde/ograda7.jpg',
      '/images/Alu Ograde/ograda8.jpg',
    ],
  },
  {
    id: 'stolarija-01',
    naziv: 'PVC stolarija — porodična kuća',
    kategorija: 'PVC stolarija',
    opis: 'Montaža energetski efikasnih PVC prozora i balkonskih vrata iz REHAU i Salamander sistema.',
    cover: '/images/Stolarija/stolarija.jpg',
    slike: [
      '/images/Stolarija/stolarija.jpg',
      '/images/Stolarija/stolarija1.jpg',
      '/images/Stolarija/stolarija2.jpg',
      '/images/Stolarija/stolarija3.jpg',
      '/images/Stolarija/stolarija4.jpg',
      '/images/Stolarija/stolarija5.jpg',
      '/images/Stolarija/stolarija6.jpg',
      '/images/Stolarija/komarnik.jpg',
    ],
  },
  {
    id: 'vrata-01',
    naziv: 'Ulazna vrata — poslovni objekat',
    kategorija: 'Vrata',
    opis: 'Aluminijska ulazna vrata s termoprekidom i sigurnosnim zaključavanjem prema Schuco standardima.',
    cover: '/images/Vrata/vrata.jpg',
    slike: [
      '/images/Vrata/vrata.jpg',
      '/images/Vrata/vrata1.jpg',
      '/images/Vrata/vrata2.jpg',
      '/images/Vrata/vrata3.jpg',
      '/images/Vrata/vrata4.jpg',
    ],
  },
  {
    id: 'zavjese-01',
    naziv: 'Zebra zavjese — stambeni prostor',
    kategorija: 'Zebra zavjese',
    opis: 'Ugradnja zebra roletni s preciznom regulacijom propusnosti svjetla i diskretan interijer dizajn.',
    cover: '/images/Zebra zavjese/zavjesa.jpg',
    slike: [
      '/images/Zebra zavjese/zavjesa.jpg',
      '/images/Zebra zavjese/zavjesa1.jpg',
      '/images/Zebra zavjese/zavjesa2.jpg',
      '/images/Zebra zavjese/zavjesa3.jpg',
      '/images/Zebra zavjese/zavjesa4.jpg',
      '/images/Zebra zavjese/zavjesa5.jpg',
    ],
  },
]

export default projekti
