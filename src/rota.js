/* Endereço da tela atual: #/tela/argumento. */
export const rota = () => (location.hash.replace(/^#\//, '') || 'agora').split('/');
