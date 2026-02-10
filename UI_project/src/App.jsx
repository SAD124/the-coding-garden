import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users = [
    {
      img: 'https://avatars.mds.yandex.net/i?id=b995c600852017f3ecee9074acf68bf3a7ce4e03-4449215-images-thumbs&n=13',
      intro: '',
      tag: 'Satisfied',
      color: 'pink'
    },
    {
      img: 'https://afnicareers.com/uploads/Finance-and-banking.jpg',
      intro: '',
      tag: 'Underserved',
      color: 'black'
    },
    {
      img: 'https://avatars.mds.yandex.net/i?id=cf1912d60b8554fa085f3744c82ee630f543e57d-4895906-images-thumbs&n=13',
      intro: '',
      tag: 'Underbanked',
      color: 'blue'
    },
    {
  img: 'https://avatars.mds.yandex.net/i?id=7442069fcb98926fa7ca3bd7705286299685bdee-10108140-images-thumbs&n=13',
  intro: '',
  tag: 'Financial Inclusion',
  color: 'teal'
},
{
  img: 'https://s3.tradingview.com/news/image/rbc:e60de977367b8-af705b4abac1fdb180aca775b942372c-resized.jpeg',
  intro: '',
  tag: 'Digital Banking',
  color: 'cyan'
}

  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}

export default App