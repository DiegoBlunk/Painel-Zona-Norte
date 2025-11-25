import { Coordinator, ACS, Unit } from './types';

export const INITIAL_COORDINATORS: Coordinator[] = [
  { id: 1, name: "Ricardo / Lucas", area: "Vila da Penha", votes: 1041, meta2026: 2082 },
  { id: 2, name: "Larissa / Yuri", area: "Irajá", votes: 1600, meta2026: 3200 },
  { id: 3, name: "Mônica / Caludinho", area: "Madureira", votes: 741, meta2026: 1482 },
  { id: 4, name: "Mônica / Eunice", area: "Vila Valqueire", votes: 674, meta2026: 1348 },
  { id: 5, name: "Eduardo", area: "Guadalupe", votes: 600, meta2026: 1200 },
  { id: 6, name: "Marcelo Almeida", area: "Marechal Hermes", votes: 563, meta2026: 1126 },
  { id: 7, name: "Diego Ferreira", area: "Vila Kosmos", votes: 245, meta2026: 490 },
  { id: 8, name: "Karen Calixto", area: "Vaz Lobo", votes: 473, meta2026: 946 },
  { id: 9, name: "Juan Gomes", area: "Coelho Neto", votes: 360, meta2026: 720 },
  { id: 10, name: "Diego Blunk", area: "Costa Barros", votes: 109, meta2026: 218 },
  // Adding placeholders for missing data in OCR to flesh out the UI
  { id: 11, name: "Rocha Miranda Rep", area: "Rocha Miranda", votes: 734, meta2026: 1468 },
];

export const INITIAL_ACS: ACS[] = [
  { 
    id: 1, 
    name: "Vanessa da Silva Gonçalves", 
    email: "vanessasgoncalves0@gmail.com", 
    phone: "(21) 97314-9169", 
    unit: "CF MANOEL FERNANDES DE ARAUJO", 
    manager: "Bruno Mendes", 
    managerPhone: "(21) 96415-8212",
    local: "Pavuna"
  },
  { 
    id: 2, 
    name: "Ana Lucia Fernandes", 
    email: "alfts1@hotmail.com", 
    phone: "(21) 98821-5854", 
    unit: "CF CYPRIANO DAS CHAGAS MEDEIROS", 
    manager: "Aline do Nascimento", 
    managerPhone: "(21) 99214-6028",
    local: "Coelho Neto"
  },
  { 
    id: 3, 
    name: "Daiana Ribeiro Passos", 
    email: "daiana_passos@yahoo.com.br", 
    phone: "(21) 96510-5274", 
    unit: "CF CYPRIANO DAS CHAGAS MEDEIROS", 
    manager: "Aline do Nascimento",
    local: "Coelho Neto" 
  },
  {
    id: 4,
    name: "Elizete Goncalves de Souza",
    email: "elizete.goncalves.souza@gmail.com",
    phone: "(21) 98187-6894",
    unit: "CF IVANIR DE MELLO",
    manager: "Bruno Fernando Correa",
    managerPhone: "(21) 98664-3038",
    local: "Deodoro"
  },
  {
    id: 5,
    name: "Samia Menezes da Silva",
    email: "samiamds@yahoo.com.br",
    phone: "(21) 97042-8992",
    unit: "CF MANOEL FERNANDES DE ARAUJO",
    manager: "Bruno Mendes",
    local: "Pavuna"
  }
];

export const INITIAL_UNITS: Unit[] = [
  { id: 1, name: "CF MANOEL FERNANDES DE ARAUJO", address: "Laudo de Camargo, s/n", manager: "Bruno Mendes", phone: "(21) 96415-8212" },
  { id: 2, name: "CF CYPRIANO DAS CHAGAS MEDEIROS", address: "Rua Jumirim, 87", manager: "Aline do Nascimento", phone: "(21) 99214-6028" },
  { id: 3, name: "CF IVANIR DE MELLO", address: "Estrada Marechal Alencastro, S/N", manager: "Bruno Fernando", phone: "(21) 98664-3038" },
  { id: 4, name: "CF MESTRE MOLEQUINHO DO IMPERIO", address: "Rua Iguaçu, S/N", manager: "Fabio Carvalho", phone: "(21) 96544-7362" }
];