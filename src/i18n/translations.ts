export type Locale = "en" | "es" | "pt";

export const SUPPORTED_LOCALES: readonly {
  code: Locale;
  label: string;
  nativeName: string;
}[] = [
  { code: "en", label: "EN", nativeName: "English" },
  { code: "es", label: "ES", nativeName: "Español" },
  { code: "pt", label: "PT", nativeName: "Português" },
];

export interface TranslationSchema {
  language: {
    switcherLabel: string;
  };
  app: {
    eyebrow: string;
    connectEyebrow: string;
    connectTitle: string;
    connectDescription: string;
  };
  loading: {
    defaultLabel: string;
  };
  wallet: {
    connect: string;
    connecting: string;
  };
  walletModal: {
    title: string;
    close: string;
    loadingWallets: string;
    detected: string;
    moreWallets: string;
    empty: string;
    footerPrompt: string;
    learnMore: string;
    install: string;
    qrCode: string;
    connectingTo: (name: string) => string;
  };
  notDeployed: {
    eyebrow: string;
    title: string;
    descriptionBeforeCode: string;
    descriptionAfterCode: string;
  };
  circuit: {
    eyebrow: string;
    title: string;
    verifyingModal: string;
    instructionsPart1: string;
    instructionsPart2: string;
    instructionsPart3: string;
    expectedOutput: string;
    downloadInput: string;
    verifyProof: string;
    verifying: string;
    refreshArtifacts: string;
    invalidSignalsError: string;
    connectWalletError: string;
    missingArtifactsNote: string;
    verifiedSuccess: string;
    verificationFailedBeforeCode: string;
    verificationFailedAfterCode: string;
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  en: {
    language: {
      switcherLabel: "Select language",
    },
    app: {
      eyebrow: "Caatinga ZK",
      connectEyebrow: "Get started",
      connectTitle: "Connect your wallet",
      connectDescription:
        "Connect a Stellar wallet to verify Groth16 proofs on the deployed verifier contract.",
    },
    loading: {
      defaultLabel: "Loading…",
    },
    wallet: {
      connect: "Connect",
      connecting: "Connecting...",
    },
    walletModal: {
      title: "Connect a wallet",
      close: "Close",
      loadingWallets: "Loading wallets",
      detected: "Detected",
      moreWallets: "More wallets",
      empty: "No wallets available. Install a Stellar wallet to continue.",
      footerPrompt: "New to Stellar wallets?",
      learnMore: "Learn more ↗",
      install: "Install ↗",
      qrCode: "QR code",
      connectingTo: (name: string) => `Connecting to ${name}…`,
    },
    notDeployed: {
      eyebrow: "Get started",
      title: "Verifier not deployed",
      descriptionBeforeCode:
        "The Groth16 verifier has no on-chain ID yet. Build and deploy first — the dApp reads the contract ID from ",
      descriptionAfterCode:
        ". Deploy also generates TypeScript bindings automatically.",
    },
    circuit: {
      eyebrow: "Multiplier circuit",
      title: "Groth16 proof",
      verifyingModal: "Verifying proof…",
      instructionsPart1: "Set private inputs, download ",
      instructionsPart2: ", run ",
      instructionsPart3: ", then verify the proof on-chain with your wallet.",
      expectedOutput: "Expected public output",
      downloadInput: "Download input.json",
      verifyProof: "Verify proof on-chain",
      verifying: "Verifying…",
      refreshArtifacts: "Refresh artifacts",
      invalidSignalsError: "Enter valid integer values for a and b.",
      connectWalletError: "Connect a wallet before verifying on-chain.",
      missingArtifactsNote: `Proof artifacts are missing from .artifacts/zk/main/.
Run:
npm run caatinga:zk:setup
Then refresh artifacts and verify again.`,
      verifiedSuccess: "Proof verified on-chain.",
      verificationFailedBeforeCode:
        "Proof verification failed on-chain. Check that circuits/input.json matches the downloaded values and re-run ",
      verificationFailedAfterCode: ".",
    },
  },
  es: {
    language: {
      switcherLabel: "Seleccionar idioma",
    },
    app: {
      eyebrow: "Caatinga ZK",
      connectEyebrow: "Primeros pasos",
      connectTitle: "Conecta tu billetera",
      connectDescription:
        "Conecta una billetera de Stellar para verificar pruebas Groth16 en el contrato verificador desplegado.",
    },
    loading: {
      defaultLabel: "Cargando…",
    },
    wallet: {
      connect: "Conectar",
      connecting: "Conectando...",
    },
    walletModal: {
      title: "Conectar una billetera",
      close: "Cerrar",
      loadingWallets: "Cargando billeteras",
      detected: "Detectadas",
      moreWallets: "Más billeteras",
      empty: "No hay billeteras disponibles. Instala una billetera de Stellar para continuar.",
      footerPrompt: "¿Nuevo en las billeteras de Stellar?",
      learnMore: "Más información ↗",
      install: "Instalar ↗",
      qrCode: "Código QR",
      connectingTo: (name: string) => `Conectando con ${name}…`,
    },
    notDeployed: {
      eyebrow: "Primeros pasos",
      title: "Verificador no desplegado",
      descriptionBeforeCode:
        "El verificador Groth16 aún no tiene un ID on-chain. Compila y despliega primero: la dApp lee el ID del contrato desde ",
      descriptionAfterCode:
        ". El despliegue también genera automáticamente los bindings de TypeScript.",
    },
    circuit: {
      eyebrow: "Circuito multiplicador",
      title: "Prueba Groth16",
      verifyingModal: "Verificando prueba…",
      instructionsPart1: "Define las entradas privadas, descarga ",
      instructionsPart2: ", ejecuta ",
      instructionsPart3: " y luego verifica la prueba on-chain con tu billetera.",
      expectedOutput: "Salida pública esperada",
      downloadInput: "Descargar input.json",
      verifyProof: "Verificar prueba on-chain",
      verifying: "Verificando…",
      refreshArtifacts: "Actualizar artefactos",
      invalidSignalsError: "Ingresa valores enteros válidos para a y b.",
      connectWalletError: "Conecta una billetera antes de verificar on-chain.",
      missingArtifactsNote: `Faltan los artefactos de la prueba en .artifacts/zk/main/.
Ejecuta:
npm run caatinga:zk:setup
Luego actualiza los artefactos y vuelve a verificar.`,
      verifiedSuccess: "Prueba verificada on-chain.",
      verificationFailedBeforeCode:
        "La verificación de la prueba falló on-chain. Comprueba que circuits/input.json coincida con los valores descargados y vuelve a ejecutar ",
      verificationFailedAfterCode: ".",
    },
  },
  pt: {
    language: {
      switcherLabel: "Selecionar idioma",
    },
    app: {
      eyebrow: "Caatinga ZK",
      connectEyebrow: "Primeiros passos",
      connectTitle: "Conecte sua carteira",
      connectDescription:
        "Conecte uma carteira Stellar para verificar provas Groth16 no contrato verificador implantado.",
    },
    loading: {
      defaultLabel: "Carregando…",
    },
    wallet: {
      connect: "Conectar",
      connecting: "Conectando...",
    },
    walletModal: {
      title: "Conectar uma carteira",
      close: "Fechar",
      loadingWallets: "Carregando carteiras",
      detected: "Detectadas",
      moreWallets: "Mais carteiras",
      empty: "Nenhuma carteira disponível. Instale uma carteira Stellar para continuar.",
      footerPrompt: "Novo em carteiras Stellar?",
      learnMore: "Saiba mais ↗",
      install: "Instalar ↗",
      qrCode: "Código QR",
      connectingTo: (name: string) => `Conectando a ${name}…`,
    },
    notDeployed: {
      eyebrow: "Primeiros passos",
      title: "Verificador não implantado",
      descriptionBeforeCode:
        "O verificador Groth16 ainda não possui um ID on-chain. Compile e implante primeiro — a dApp lê o ID do contrato em ",
      descriptionAfterCode:
        ". O deploy também gera automaticamente os bindings em TypeScript.",
    },
    circuit: {
      eyebrow: "Circuito multiplicador",
      title: "Prova Groth16",
      verifyingModal: "Verificando prova…",
      instructionsPart1: "Defina as entradas privadas, baixe ",
      instructionsPart2: ", execute ",
      instructionsPart3: " e depois verifique a prova on-chain com sua carteira.",
      expectedOutput: "Saída pública esperada",
      downloadInput: "Baixar input.json",
      verifyProof: "Verificar prova on-chain",
      verifying: "Verificando…",
      refreshArtifacts: "Atualizar artefatos",
      invalidSignalsError: "Informe valores inteiros válidos para a e b.",
      connectWalletError: "Conecte uma carteira antes de verificar on-chain.",
      missingArtifactsNote: `Os artefatos da prova não estão em .artifacts/zk/main/.
Execute:
npm run caatinga:zk:setup
Depois atualize os artefatos e verifique novamente.`,
      verifiedSuccess: "Prova verificada on-chain.",
      verificationFailedBeforeCode:
        "A verificação da prova falhou on-chain. Verifique se circuits/input.json corresponde aos valores baixados e execute novamente ",
      verificationFailedAfterCode: ".",
    },
  },
};
