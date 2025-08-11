// app/licitacoes/agente-captacao/page.tsx

"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

type Origem = "PNCP" | "Conlicitação";
type Status =
  | "Pendente"
  | "Rejeitada pela IA"
  | "Aprovada pela IA"
  | "Aprovada para Disputa";

interface Licitacao {
  id: string;
  titulo: string;
  descricao: string;
  origem: Origem;
  status: Status;
  justificativaIA?: string;
  dataCaptacao: string;
  orgao: string;
  uf: string;
  municipio: string;
  prazoProposta: string;
  valorEstimado?: number;
  modalidade?: string;
}

export default function AgenteCaptacaoDashboard() {
  const [licitacoes, setLicitacoes] = useState<Licitacao[]>([
    {
      id: "1",
      titulo: "Licitação nº 2025/001",
      descricao:
        "Aquisição de software de gestão escolar com suporte técnico por 12 meses, incluindo treinamento de usuários e integração com sistemas existentes da rede municipal.",
      origem: "PNCP",
      status: "Aprovada pela IA",
      dataCaptacao: "2025-08-10",
      orgao: "Prefeitura Municipal de São Paulo",
      uf: "SP",
      municipio: "São Paulo",
      prazoProposta: "2025-08-20T17:00:00",
      valorEstimado: 250000,
      modalidade: "Pregão Eletrônico",
    },
    {
      id: "2",
      titulo: "Licitação nº 2025/002",
      descricao:
        "Serviço de jardinagem em prédios públicos, abrangendo corte de grama, poda de árvores e manutenção de canteiros, com fornecimento de insumos e equipamentos.",
      origem: "Conlicitação",
      status: "Rejeitada pela IA",
      justificativaIA: "Não se enquadra no escopo por não envolver tecnologia.",
      dataCaptacao: "2025-08-09",
      orgao: "Câmara Municipal de Belo Horizonte",
      uf: "MG",
      municipio: "Belo Horizonte",
      prazoProposta: "2025-08-15T14:00:00",
      valorEstimado: 80000,
      modalidade: "Concorrência",
    },
  ]);

  const avancarParaDisputa = (id: string) => {
    setLicitacoes((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, status: "Aprovada para Disputa" } : l
      )
    );
  };

  const getStatusColor = (status: Status) => {
    switch (status) {
      case "Pendente":
        return "bg-gray-200 text-gray-800";
      case "Rejeitada pela IA":
        return "bg-red-200 text-red-800";
      case "Aprovada pela IA":
        return "bg-green-200 text-green-800";
      case "Aprovada para Disputa":
        return "bg-blue-200 text-blue-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  const formatarDataHora = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const renderTabela = (dados: Licitacao[]) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Título</TableHead>
          <TableHead>Origem</TableHead>
          <TableHead>UF</TableHead>
          <TableHead>Município</TableHead>
          <TableHead>Prazo</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dados.length > 0 ? (
          dados.map((licitacao) => (
            <TableRow key={licitacao.id}>
              <TableCell>{licitacao.titulo}</TableCell>
              <TableCell>{licitacao.origem}</TableCell>
              <TableCell>{licitacao.uf}</TableCell>
              <TableCell>{licitacao.municipio}</TableCell>
              <TableCell>{formatarDataHora(licitacao.prazoProposta)}</TableCell>
              <TableCell>
                <Badge className={getStatusColor(licitacao.status)}>
                  {licitacao.status}
                </Badge>
              </TableCell>
              <TableCell>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="secondary" size="sm">
                      Ver detalhes
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>{licitacao.titulo}</SheetTitle>
                      <SheetDescription>
                        Origem: {licitacao.origem} — Captada em{" "}
                        {new Date(
                          licitacao.dataCaptacao
                        ).toLocaleDateString("pt-BR")}
                      </SheetDescription>
                    </SheetHeader>

                    <div className="space-y-4 mt-4 text-sm">
                      <p><strong>Órgão:</strong> {licitacao.orgao}</p>
                      <p><strong>UF:</strong> {licitacao.uf}</p>
                      <p><strong>Município:</strong> {licitacao.municipio}</p>
                      <p><strong>Modalidade:</strong> {licitacao.modalidade || "—"}</p>
                      <p><strong>Prazo para Proposta:</strong> {formatarDataHora(licitacao.prazoProposta)}</p>
                      <p><strong>Valor Estimado:</strong> {licitacao.valorEstimado ? `R$ ${licitacao.valorEstimado.toLocaleString("pt-BR")}` : "—"}</p>

                      <div>
                        <strong>Descrição:</strong>
                        <p className="leading-relaxed mt-1">{licitacao.descricao}</p>
                      </div>

                      {licitacao.status === "Rejeitada pela IA" && (
                        <Alert variant="destructive">
                          <AlertTitle>Rejeitado pela IA</AlertTitle>
                          <AlertDescription>
                            {licitacao.justificativaIA}
                          </AlertDescription>
                        </Alert>
                      )}

                      <Button className="w-full">Gerar proposta</Button>
                      <Button variant="outline" className="w-full">
                        Gerar pré-precificação
                      </Button>

                      {(licitacao.status === "Rejeitada pela IA" ||
                        licitacao.status === "Aprovada pela IA") && (
                          <Button
                            variant="default"
                            className="w-full"
                            onClick={() => avancarParaDisputa(licitacao.id)}
                          >
                            Aprovar para Disputa
                          </Button>
                        )}
                    </div>
                  </SheetContent>
                </Sheet>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={7} className="text-center py-6 text-muted-foreground">
              Nenhuma licitação encontrada
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  return (
    <div className="p-6 space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {licitacoes.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Pendente</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {licitacoes.filter((l) => l.status === "Pendente").length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Aprovada pela IA</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {licitacoes.filter((l) => l.status === "Aprovada pela IA").length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Aprovada para Disputa</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            {licitacoes.filter((l) => l.status === "Aprovada para Disputa").length}
          </CardContent>
        </Card>
      </div>

      {/* Tabs com tabela */}
      <Tabs defaultValue="todas" className="w-full">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="todas">Todas</TabsTrigger>
          <TabsTrigger value="pendente">Pendente</TabsTrigger>
          <TabsTrigger value="aprovada-ia">Aprovada pela IA</TabsTrigger>
          <TabsTrigger value="aprovada-disputa">Aprovada para Disputa</TabsTrigger>
          <TabsTrigger value="rejeitada-ia">Rejeitada pela IA</TabsTrigger>
        </TabsList>

        <TabsContent value="todas">
          {renderTabela(licitacoes)}
        </TabsContent>

        <TabsContent value="pendente">
          {renderTabela(licitacoes.filter(l => l.status === "Pendente"))}
        </TabsContent>

        <TabsContent value="aprovada-ia">
          {renderTabela(licitacoes.filter(l => l.status === "Aprovada pela IA"))}
        </TabsContent>

        <TabsContent value="aprovada-disputa">
          {renderTabela(licitacoes.filter(l => l.status === "Aprovada para Disputa"))}
        </TabsContent>

        <TabsContent value="rejeitada-ia">
          {renderTabela(licitacoes.filter(l => l.status === "Rejeitada pela IA"))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
