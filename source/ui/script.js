let clientes = [];
        let contadorID = 1;

        function validarTempo(input, max, idProximo) {
            input.value = input.value.replace(/\D/g, '');
            
            if (input.value.length > 2) {
                input.value = input.value.slice(0, 2);
            }
            
            if (input.value !== '' && parseInt(input.value) > max) {
                input.value = max;
            }

            if (input.value.length == 2 && idProximo) {
                document.getElementById(idProximo).focus();
            }
        }

        function atualizarAmPm(tipo) {
            let inputId = tipo === 'servidor' ? 'servidor-hh' : `manual-${tipo}-hh`;
            let spanId = tipo === 'servidor' ? 'servidor-ampm' : `${tipo}-ampm`;
            
            // Correção: Agora usa as variáveis de ID definidas acima
            const hhInput = document.getElementById(inputId).value;
            const ampmSpan = document.getElementById(spanId);
            
            if (hhInput === '') {
                ampmSpan.innerText = '--';
                return;
            }
            
            const hh = parseInt(hhInput);
            if (!isNaN(hh)) {
                ampmSpan.innerText = hh >= 12 ? 'PM' : 'AM';
            }
        }

        function tempoParaMinutos(horaStr) {
            let [h, m] = horaStr.split(':').map(Number);
            return h * 60 + m;
        }

        function minutosParaTempo(minutosTotais) {
            let h = Math.floor(Math.abs(minutosTotais) / 60) % 24;
            let m = Math.round(Math.abs(minutosTotais) % 60);
            
            if (minutosTotais < 0) {
                h = (24 - h) % 24;
                if (m > 0) {
                    m = 60 - m;
                    h = (h - 1 + 24) % 24;
                }
            }

            let periodo = h >= 12 ? 'PM' : 'AM';
            let h12 = h % 12 || 12;
            
            return String(h12).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ' ' + periodo;
        }

        function formatarAmPm(horaStr) {
            if (!horaStr) return "";
            let [h, m] = horaStr.split(':').map(Number);
            let periodo = h >= 12 ? 'PM' : 'AM';
            let h12 = h % 12 || 12;
            return String(h12).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ' ' + periodo;
        }

        function formatarAjuste(dif) {
            let num = Math.round(dif);
            return num > 0 ? `+${num} min` : `${num} min`;
        }

        function gerarNumeroAleatorio(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        function limparResultados() {
            document.getElementById('painel-resultados').style.display = 'none';
        }

        function getHoraServidor() {
            let hh = document.getElementById('servidor-hh').value;
            let mm = document.getElementById('servidor-mm').value;
            
            if (!hh) hh = '10';
            if (!mm) mm = '00';
            
            return `${hh.padStart(2, '0')}:${mm.padStart(2, '0')}`;
        }

        function resetarClientes() {
            clientes = [];
            contadorID = 1;
            limparResultados();
            atualizarListaClientes();
        }

        function adicionarClienteManual() {
            let localHH = document.getElementById('manual-local-hh').value;
            let localMM = document.getElementById('manual-local-mm').value;
            let envioHH = document.getElementById('manual-envio-hh').value;
            let envioMM = document.getElementById('manual-envio-mm').value;

            if (!localHH) return alert("Preencha a Hora Local.");
            if (!envioHH) return alert("Preencha a Hora de Envio.");
            
            localHH = localHH.padStart(2, '0');
            localMM = (localMM || '00').padStart(2, '0');
            envioHH = envioHH.padStart(2, '0');
            envioMM = (envioMM || '00').padStart(2, '0');

            limparResultados();

            const inputLocal = `${localHH}:${localMM}`;
            const inputEnvio = `${envioHH}:${envioMM}`;

            clientes.push({
                id: `Cliente ${contadorID}`,
                local: inputLocal,
                envio: inputEnvio
            });
            
            contadorID++;
            atualizarListaClientes();

            document.getElementById('manual-local-hh').value = '';
            document.getElementById('manual-local-mm').value = '';
            document.getElementById('manual-envio-hh').value = '';
            document.getElementById('manual-envio-mm').value = '';
            document.getElementById('local-ampm').innerText = '--';
            document.getElementById('envio-ampm').innerText = '--';
        }

        function adicionarClienteAleatorio() {
            limparResultados();
            const horaServidorStr = getHoraServidor();
            const minServidor = tempoParaMinutos(horaServidorStr); 
            // Correção: a linha duplicada de 'const minServidor...' foi removida

            const variacaoLocal = gerarNumeroAleatorio(-30, 30); 
            
            let hL = Math.floor(Math.abs(minServidor + variacaoLocal) / 60) % 24;
            let mL = Math.round(Math.abs(minServidor + variacaoLocal) % 60);
            const horaLocal24h = String(hL).padStart(2, '0') + ':' + String(mL).padStart(2, '0');

            const variacaoEnvio = gerarNumeroAleatorio(0, 15);
            let hE = Math.floor(Math.abs(tempoParaMinutos(horaLocal24h) + variacaoEnvio) / 60) % 24;
            let mE = Math.round(Math.abs(tempoParaMinutos(horaLocal24h) + variacaoEnvio) % 60);
            const horaEnvio24h = String(hE).padStart(2, '0') + ':' + String(mE).padStart(2, '0');

            clientes.push({
                id: `Cliente ${contadorID}`,
                local: horaLocal24h,
                envio: horaEnvio24h
            });
            contadorID++;
            
            atualizarListaClientes();
        }

        function atualizarListaClientes() {
            const container = document.getElementById('lista-clientes');
            document.getElementById('contador-badge').innerText = clientes.length;
            
            if (clientes.length === 0) {
                container.innerHTML = `<div class="empty-state" id="empty-state">Nenhum processo adicionado.<br>Preencha acima ou gere um aleatório.</div>`;
                return;
            }

            container.innerHTML = '';
            [...clientes].reverse().forEach(c => {
                container.innerHTML += `
                    <div class="client-item">
                        <div><strong>${c.id}</strong></div>
                        <div class="client-info" style="text-align: right;">
                            <span>Local: <strong>${formatarAmPm(c.local)}</strong></span>
                            <span>Envio: <strong>${formatarAmPm(c.envio)}</strong></span>
                        </div>
                    </div>
                `;
            });
        }

        function sincronizar() {
            if (clientes.length === 0) {
                alert("Adicione pelo menos um processo cliente antes de sincronizar!");
                return;
            }

            // Correção: Agora usa a função getHoraServidor() em vez do .value do id antigo
            const minServidor = tempoParaMinutos(getHoraServidor());
            
            let somaMinutos = minServidor;
            clientes.forEach(c => { somaMinutos += tempoParaMinutos(c.local); });
            
            let mediaMinutos = somaMinutos / (clientes.length + 1); 
            
            document.getElementById('res-clock').innerText = minutosParaTempo(mediaMinutos);

            let htmlAjustes = `
                <div class="data-row">
                    <span>🖥️ Servidor</span>
                    <span class="valor-destaque">${formatarAjuste(mediaMinutos - minServidor)}</span>
                </div>
            `;
            
            clientes.forEach(c => {
                let dif = mediaMinutos - tempoParaMinutos(c.local);
                htmlAjustes += `
                    <div class="data-row">
                        <span>👤 ${c.id}</span>
                        <span class="valor-destaque">${formatarAjuste(dif)}</span>
                    </div>
                `;
            });
            document.getElementById('res-ajustes').innerHTML = htmlAjustes;

            let clientesOrdenados = [...clientes].sort((a, b) => tempoParaMinutos(a.envio) - tempoParaMinutos(b.envio));
            
            let htmlOrdem = '';
            clientesOrdenados.forEach((c, index) => {
                htmlOrdem += `
                    <div class="data-row">
                        <span><strong>${index + 1}º</strong> a enviar</span>
                        <span>${c.id} <small style="color:var(--text-muted)">(às ${formatarAmPm(c.envio)})</small></span>
                    </div>
                `;
            });
            document.getElementById('res-ordem').innerHTML = htmlOrdem;

            document.getElementById('painel-resultados').style.display = 'block';
            document.getElementById('painel-resultados').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }