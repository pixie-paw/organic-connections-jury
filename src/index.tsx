/* @refresh reload */
import { render } from 'solid-js/web';
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource-variable/inter/index.css';
import './styles/deck.css';
import App from './App';

render(() => <App />, document.getElementById('root')!);
