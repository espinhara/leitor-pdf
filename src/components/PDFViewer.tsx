import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Box, Container, Paper, Typography, CircularProgress, Fab } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

// Configuração essencial do Worker para o Vite/Webpack
// Estamos usando o CDN para garantir que funcione sem configuração complexa de build
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// Importar estilos padrões do react-pdf (necessário para a camada de texto funcionar e ser selecionável)
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

interface PDFViewerProps {
  fileUrl: string; // URL ou base64 do PDF
}

export default function PDFViewer({ fileUrl }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4 }}>
          Visualizador A4
        </Typography>

        <Document
          file={fileUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <Box display="flex" justifyContent="center" p={5}>
              <CircularProgress />
            </Box>
          }
          error={
            <Box display="flex" justifyContent="center" p={5}>
              <Typography color="error">Erro ao carregar PDF.</Typography>
            </Box>
          }
        >
          {/* Renderiza todas as páginas */}
          {Array.from(new Array(numPages), (el, index) => (
            <Box key={`page_${index + 1}`} sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
              {/* O Paper do MUI simula a folha física */}
              <Paper 
                elevation={4} 
                sx={{ 
                  padding: 0, 
                  overflow: 'hidden',
                  // Tamanho A4 proporcional ou fixo se desejar
                  // width: '210mm', 
                  // height: '297mm' 
                }}
              >
                <Page 
                  pageNumber={index + 1} 
                  renderTextLayer={true} // Permite selecionar o texto (Ctrl+C)
                  renderAnnotationLayer={true} // Links funcionam
                  scale={1.2} // Ajuste o zoom aqui (1.0 a 2.0)
                  width={600} // Largura em pixels para caber na tela
                />
              </Paper>
            </Box>
          ))}
        </Document>
      </Container>
    </Box>
  );
}