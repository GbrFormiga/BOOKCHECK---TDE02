document.addEventListener('DOMContentLoaded', () => {
    // Adiciona as referências de navegação
    const homeView = document.getElementById('home-view');
    const mainView = document.getElementById('main-view');
    const appHeader = document.getElementById('app-header');
    const mainLogoLink = document.getElementById('main-logo-link');

    const form = document.getElementById('registroForm');
    const tabelaBody = document.querySelector('#tabelaRegistros tbody');
    const searchField = document.getElementById('searchField');
    const searchButton = document.getElementById('searchButton');
    
    // id automatico, ele vai adicionar mais 1 sempre q proximo cliente se registrar
    let proximoClienteId = 1001; 
    
    // Armazenar todos os registros para facilitar a busca e filtro
    let registrosAtuais = []; 
    
    // Funções de Navegação
    function showMainView() {
        homeView.style.display = 'none';
        mainView.style.display = 'block';
    }

    function showHomeView() {
        mainView.style.display = 'none';
        homeView.style.display = 'flex'; 
    }

    if (appHeader) {
        appHeader.addEventListener('click', showHomeView);
    }
    
    if (mainLogoLink) {
        mainLogoLink.addEventListener('click', showMainView);
    }
    


    //Funcoes de adiçao de registro
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const titulo = document.getElementById('titulo').value;
        const idLivro = document.getElementById('idLivro').value;
        const leitor = document.getElementById('leitor').value;
        const telefone = document.getElementById('telefone').value;
        const endereco = document.getElementById('endereco').value;
        const dataAluguel = document.getElementById('dataAluguel').value;
        const dataDevolucao = document.getElementById('dataDevolucao').value;
        const idCliente = `CLI-${proximoClienteId++}`; 

        const novoRegistro = {
            idCliente,
            titulo,
            idLivro,
            leitor,
            telefone,
            endereco,
            dataAluguel: formatarData(dataAluguel),
            dataDevolucao: formatarData(dataDevolucao)
        };

        // Adiciona a lista de registros e atualiza a tabela
        registrosAtuais.push(novoRegistro);
        renderizarTabela(registrosAtuais);

        form.reset();
    });

    // barrinha pra pesquisar por nome e id
    searchButton.addEventListener('click', function() {
        filtrarRegistros();
    });
    
    searchField.addEventListener('keyup', function(e) {
        if (e.key === 'Enter' || searchField.value === '') { 
            filtrarRegistros();
        }
    });

    function filtrarRegistros() {
        const termoBusca = searchField.value.toLowerCase().trim();

        if (!termoBusca) {
            renderizarTabela(registrosAtuais); //volta aa mostrar tudo se nao pesquisar nada
            return;
        }

        const registrosFiltrados = registrosAtuais.filter(registro => {
            return registro.leitor.toLowerCase().includes(termoBusca) ||
                   registro.idCliente.toLowerCase().includes(termoBusca);
        });

        renderizarTabela(registrosFiltrados);
    }
    
    //função pra criar a tabela do cliente
    function renderizarTabela(listaDeRegistros) {
        tabelaBody.innerHTML = '';

        listaDeRegistros.forEach(registro => {
            const novaLinha = document.createElement('tr');
            
            novaLinha.innerHTML = `
                <td>${registro.idCliente}</td>
                <td>${registro.titulo}</td>
                <td>${registro.idLivro}</td>
                <td>${registro.leitor}</td>
                <td>${registro.telefone}</td>
                <td>${registro.endereco}</td>
                <td>${registro.dataAluguel}</td>
                <td>${registro.dataDevolucao}</td>
            `;
            tabelaBody.appendChild(novaLinha);
        });

        // se a lista tiver vazia ou nao achar nada na busca
        if (listaDeRegistros.length === 0) {
            tabelaBody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:#3c82e7;">Nenhum registro encontrado.</td></tr>';
        }
    }
    
    function formatarData(dataString) {
        if (!dataString) return '';
        const partes = dataString.split('-'); 
        
        if (partes.length === 3) {
            return `${partes[2]}/${partes[1]}/${partes[0]}`;
        }
        
        return dataString;
    }


    renderizarTabela(registrosAtuais); 
});