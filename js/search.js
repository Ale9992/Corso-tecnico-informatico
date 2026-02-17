// Sistema di ricerca nel corso (24 moduli - 1 per argomento)
const searchData = {
    modules: [
        { title: "Concetti Fondamentali", url: "moduli/fondamenti.html", keywords: ["informatica", "hardware", "software", "bit", "byte", "architettura", "calcolatore"] },
        { title: "BIOS, UEFI e Sistemi Operativi", url: "moduli/fondamenti.html", keywords: ["bios", "uefi", "firmware", "boot", "windows", "linux", "macos", "sistema operativo"] },
        { title: "Assemblaggio Computer", url: "moduli/hardware.html", keywords: ["assemblaggio", "montaggio", "pc", "cpu", "scheda madre", "ram", "case", "primo avvio"] },
        { title: "Connettori e Cavi", url: "moduli/hardware.html", keywords: ["connettori", "cavi", "sata", "pcie", "usb", "hdmi", "displayport"] },
        { title: "GPU (Schede Video)", url: "moduli/hardware.html", keywords: ["gpu", "scheda video", "grafica", "nvidia", "amd"] },
        { title: "Display e Monitor", url: "moduli/hardware.html", keywords: ["display", "monitor", "schermo", "multi-monitor", "connettori video"] },
        { title: "Notebook e Portatili", url: "moduli/hardware.html", keywords: ["notebook", "portatile", "laptop"] },
        { title: "Manutenzione PC", url: "moduli/manutenzione.html", keywords: ["manutenzione", "pulizia", "preventiva", "backup"] },
        { title: "Problemi Hardware", url: "moduli/manutenzione.html", keywords: ["problemi hardware", "diagnostica", "componenti", "sostituzione"] },
        { title: "BSOD (Blue Screen)", url: "moduli/manutenzione.html", keywords: ["bsod", "blue screen", "errore", "schermata blu"] },
        { title: "Modalità Provvisoria", url: "moduli/manutenzione.html", keywords: ["modalità provvisoria", "safe mode", "avvio"] },
        { title: "Ripristino Avvio", url: "moduli/manutenzione.html", keywords: ["ripristino", "avvio", "recovery", "sistema"] },
        { title: "Tools di Diagnostica e Ripristino", url: "moduli/manutenzione.html", keywords: ["tools", "diagnostica", "ripristino", "strumenti"] },
        { title: "Le Reti", url: "moduli/reti.html", keywords: ["rete", "osi", "tcp/ip", "ipv4", "ipv6", "protocolli", "router", "switch", "subnetting"] },
        { title: "Connessioni FTTC e FTTH", url: "moduli/reti.html#connessioni", keywords: ["fttc", "ftth", "fibra", "modem", "router", "ont"] },
        { title: "VPN", url: "moduli/19-vpn.html", keywords: ["vpn", "tunnel", "wireguard", "openvpn", "ipsec"] },
        { title: "Firewall", url: "moduli/26-firewall-sicurezza-rete.html", keywords: ["firewall", "acl", "sicurezza rete", "ngfw"] },
        { title: "Accesso Remoto e Macchine Virtuali", url: "moduli/20-accesso-remoto.html", keywords: ["accesso remoto", "rdp", "ssh", "vnc", "teamviewer", "virtuali"] },
        { title: "Server", url: "moduli/server.html", keywords: ["server", "windows server", "ruoli", "funzionalità"] },
        { title: "Domini e Client", url: "moduli/server.html", keywords: ["dominio", "active directory", "client", "utenti", "gruppi"] },
        { title: "RAID", url: "moduli/server.html", keywords: ["raid", "storage", "ridondanza", "dischi"] },
        { title: "Crittografia", url: "moduli/sicurezza.html", keywords: ["crittografia", "simmetrica", "asimmetrica", "rsa", "aes"] },
        { title: "Virus e Antivirus", url: "moduli/sicurezza.html", keywords: ["virus", "antivirus", "malware", "ransomware", "edr"] },
        { title: "Kali Linux", url: "moduli/sicurezza.html", keywords: ["kali", "linux", "penetration testing", "ethical hacking"] },
        { title: "SaaS e Cloud", url: "moduli/cloud.html", keywords: ["saas", "cloud", "iaas", "paas", "aws", "azure"] }
    ]
};

function performSearch(query) {
    if (!query || query.trim().length < 2) {
        return [];
    }
    
    const searchTerm = query.toLowerCase().trim();
    const results = [];
    
    searchData.modules.forEach(module => {
        const relevance = module.keywords.filter(keyword => 
            keyword.toLowerCase().includes(searchTerm) || 
            searchTerm.includes(keyword.toLowerCase()) ||
            module.title.toLowerCase().includes(searchTerm)
        ).length;
        
        if (relevance > 0) {
            results.push({
                ...module,
                relevance
            });
        }
    });
    
    return results.sort((a, b) => b.relevance - a.relevance);
}

function displaySearchResults(results, container) {
    if (results.length === 0) {
        container.innerHTML = `
            <div class="alert alert-info">
                <i class="bi bi-info-circle"></i> Nessun risultato trovato. Prova con altri termini.
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="list-group">
            ${results.map(result => `
                <a href="${result.url}" class="list-group-item list-group-item-action">
                    <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1">${result.title}</h5>
                        <small class="text-muted">${result.relevance} corrispondenze</small>
                    </div>
                    <p class="mb-1 text-muted small">${result.url}</p>
                </a>
            `).join('')}
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const searchResults = document.getElementById('searchResults');
    
    if (searchInput && searchBtn && searchResults) {
        function doSearch() {
            const query = searchInput.value;
            const results = performSearch(query);
            displaySearchResults(results, searchResults);
        }
        
        searchBtn.addEventListener('click', doSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                doSearch();
            }
        });
    }
});
