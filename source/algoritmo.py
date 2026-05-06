def minutos_para_tempo(minutos):
    h = int(minutos // 60) % 24
    m = int(minutos % 60)
    
    periodo = "AM" if h < 12 else "PM"
    
    h_12 = h % 12
    if h_12 == 0: 
        h_12 = 12
        
    return f"{h_12:02d}:{m:02d} {periodo}"

def formatar_am_pm(hora_str):
    h, m = map(int, hora_str.split(':'))
    periodo = "AM" if h < 12 else "PM"
    h_12 = h % 12
    if h_12 == 0: 
        h_12 = 12
    return f"{h_12:02d}:{m:02d} {periodo}"

def minutos_para_tempo(minutos):
    h = int(minutos // 60) % 24
    m = int(minutos % 60)
    return f"{h:02d}:{m:02d}"

def formatar_ajuste(dif):
    return f"+{int(dif)} min" if dif > 0 else f"{int(dif)} min"

def rodar_sincronizacao():
    print("=== SISTEMA DE SINCRONIZAÇÃO DE RELÓGIOS ===")
    hora_servidor = input("Digite a hora local do Servidor (HH:MM): ")
    
    clientes = []
    contador = 1
    
    while True:
        adicionar = input(f"\nDeseja adicionar o Cliente {contador}? (s/sim para continuar, qualquer outra tecla para parar): ").strip().lower()
        
        if adicionar not in ['s', 'sim']:
            break
            
        hora_local = input(f"  -> Hora local do Cliente {contador} (HH:MM): ")
        hora_envio = input(f"  -> Hora de envio do Cliente {contador} (HH:MM): ")
        
        clientes.append({
            "id": f"Cliente {contador}",
            "hora_local": hora_local,
            "hora_envio": hora_envio
        })
        contador += 1
        print(f"✅ Cliente {contador-1} adicionado com sucesso!\n")

    if not clientes:
        print("\nNenhum cliente foi adicionado. Encerrando a sincronização.")
        return

    print("\n" + "="*40)
    print(" INICIANDO SINCRONIZAÇÃO...")
    print("="*40)
    print(f"--- SERVIDOR HORA LOCAL: {hora_servidor} ---")
    
    tempos = [formatar_am_pm(hora_servidor)]
    for c in clientes:
        tempos.append(formatar_am_pm(c["hora_local"]))
    
    media = sum(tempos) / len(tempos)
    clock_logico = minutos_para_tempo(media)
    print(f"\n[+] CLOCK LÓGICO (MÉDIA): {clock_logico}")

    print("\n[+] AJUSTES DO CLOCK:")
    print(f"Servidor: {formatar_ajuste(media - tempos[0])}")
    for c in clientes:
        dif = media - formatar_am_pm(c["hora_local"])
        print(f"{c['id']}: {formatar_ajuste(dif)}")

    print("\n[+] ORDEM DE ENVIO E ACESSO AO RECURSO:")
    clientes_ordenados = sorted(clientes, key=lambda x: formatar_am_pm(x["hora_envio"]))
    for i, c in enumerate(clientes_ordenados):
        print(f"{i+1}º processo a enviar: {c['id']} (Enviou às {c['hora_envio']})")

if __name__ == "__main__":
    rodar_sincronizacao()