import api from "./api";

export type DocumentItem = {
  id: number;
  title: string;
  file: string | null;
  uploaded_at: string;
  signed_file: string | null;
  signed: boolean;
};

export const getDocuments = async (): Promise<DocumentItem[]> => {
  const response = await api.get("/documents/");
  return Array.isArray(response.data) ? response.data : [];
};

export const uploadDocument = async (
  formData: FormData,
  onProgress?: (percent: number) => void
): Promise<DocumentItem> => {
  const response = await api.post("/documents/upload/", formData, {
    onUploadProgress: (event) => {
      if (onProgress && event.total) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    },
  });

  return response.data;
};

export const saveSignedPDF = async (documentId: number, file: Blob) => {
  const formData = new FormData();
  formData.append("signed_pdf", file, "signed-document.pdf");

  const response = await api.post(
    `/documents/${documentId}/save-signed/`,
    formData
  );

  return response.data;
};
