import tour1 from './images/tour-1.jpeg'
import tour2 from './images/tour-2.jpeg'
import tour3 from './images/tour-3.jpeg'
import tour4 from './images/tour-4.jpeg'


export const pageLinks = [
  {
    id:crypto.randomUUID(),
    href :'#home',
    text:'home'
  },
  {
    id:crypto.randomUUID(),
    href :'#about',
    text:'about'
  },
  {
    id:crypto.randomUUID(),
    href :'#services',
    text:'services'
  },
  {
    id:crypto.randomUUID(),
    href :'#tours',
    text:'tours'
  },
]

export const SocialLinks =[
  {
    id:crypto.randomUUID(),
    href:'https://www.facebook.com',
    icon:'fab fa-facebook'
  },
    {
    id:crypto.randomUUID(),
    href:'https://www.twitter.com',
    icon:'fab fa-twitter'
  },
    {
    id:crypto.randomUUID(),
    href:'https://www.twitter.com',
    icon:'fab fa-squarespace'
  }
]

export const services = [
  {
    id:crypto.randomUUID(),
    icon:'fas fa-wallet fa-fw',
    title:'saving money',
    text:'Lorem ipsum dolor sit amet consectetur adipisicing elit.Asperiores, officia.'
  },
  {
    id:crypto.randomUUID(),
    icon:'fas fa-tree fa-fw',
    title:'endless hiking',
    text:'Lorem ipsum dolor sit amet consectetur adipisicing elit.Asperiores, officia.'
  },
  {
    id:crypto.randomUUID(),
    icon:'fas fa-socks fa-fw',
    title:'amazing comfort',
    text:'Lorem ipsum dolor sit amet consectetur adipisicing elit.Asperiores, officia.'
  },
]

export const tours = [
  {
    id:crypto.randomUUID(),
    image:tour1,
    date:'august 26th, 2020',
    title:'Tibet Adventure',
    info:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
    location :'china',
    duration:6,
    cost:2100
  },
  {
    id:crypto.randomUUID(),
    image:tour2,
    date:'october 1th, 2020',
    title:'best of java',
    info:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
    location :'indonesia',
    duration:11,
    cost:1400
  },
  {
    id:crypto.randomUUID(),
    image:tour3,
    date:'september 15th, 2020',
    title:'explore hong kong',
    info:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
    location :'hong kong',
    duration:8,
    cost:5000
  },
  {
    id:crypto.randomUUID(),
    image:tour4,
    date:'december 5th, 2019',
    title:'kenya highlights',
    info:'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
    location :'kenya',
    duration:20,
    cost:3300
  },
]