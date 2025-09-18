import gitLogo from '../assets/github.png';
import { Container } from './styles';
import Input from '../components/Input';
import Button from '../components/Button';
import ItemRepo from '../components/ItemRepo';
import { api } from '../services/api';
import { useState } from 'react';


function App() {

  const [currentRepo, setCurrentRepo] = useState('')
  const [repos, setRepos] = useState([])

  const handleSerchRepo = async () => {

    const {response} = await api.get(`repos/${currentRepo}`)

    if(response.status === 200){

      const isExist = repos.find(repo => repo.id === response.data.id)

      if(isExist){
        setRepos(prev => [...prev, response]);
        setCurrentRepo('');
        return;
      }
    }
    alert('Repositório não encontrado')

  }

  const handleRemoveRepo = (id) => {
    const newRepos = repos.filter(repo => repo.id !== id)
    setRepos(newRepos)
  }

  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt='github logo'/>
      <Input value={currentRepo} onChange={(e) => setCurrentRepo(e.target.value) }/>
      <Button OnClick={handleSerchRepo}/>
      {repos.map(repo => <ItemRepo key={repo.id} handleRemoveRepo={handleRemoveRepo} repo={repo}/>)}
      <ItemRepo />
    </Container>
  );
}

export default App;
