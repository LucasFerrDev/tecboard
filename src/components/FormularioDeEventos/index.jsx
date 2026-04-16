import './styles-formDeEventos.css'
import { CampoDeFormulario } from '../CampoDeFormulario'
import { CampoDeEntrada } from '../CampoDeEntrada'
import { Label } from '../Label'
import { TituloFormulario } from '../TituloFormulario'
import { Botao } from '../botao'
import { ListaSuspensa } from '../listaSuspensa'

export function FormularioDeEventos () {
  
  return (
    <form className='form-evento'>
      <TituloFormulario>
        Preencha para criar eventos
      </TituloFormulario>
      <div className='campos'>
        <CampoDeFormulario>
        <Label htmlFor='nomeEvento'>
          Qual o nome do evento? 
        </Label>
        <CampoDeEntrada type='text' id='nomeEvento' placeholder='Summer dev hits' name='nomeEvento' />
      </CampoDeFormulario>
      <CampoDeFormulario>
        <Label htmlFor='dataEvento'>
          Data do Evento
        </Label>
        <CampoDeEntrada type='date' id='data' name='dataEvento'/>
      </CampoDeFormulario>
      <CampoDeFormulario>
        <Label htmlFor='ListaSuspensa'>
          Tema do Evento
        </Label>
        <ListaSuspensa />
      </CampoDeFormulario>
      </div>
      <div className='acoes'>
        <Botao>
          Criar Evento
        </Botao>
      </div>
    </form>
  )
}