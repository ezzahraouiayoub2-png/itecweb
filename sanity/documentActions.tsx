"use client";

import { CopyPlus } from "lucide-react";
import { useCallback, useState } from "react";
import { firstValueFrom } from "rxjs";
import { filter } from "rxjs/operators";
import {
  useClient,
  useDocumentOperation,
  useDocumentStore,
  type DocumentActionComponent,
  type DocumentActionProps,
} from "sanity";
import { useRouter } from "sanity/router";

function createDuplicateId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `post-${crypto.randomUUID()}`;
  }

  return `post-${Date.now()}`;
}

export const duplicateAsSeoDraftAction: DocumentActionComponent = ({
  draft,
  id,
  onComplete,
  published,
  type,
}: DocumentActionProps) => {
  const { duplicate } = useDocumentOperation(id, type);
  const documentStore = useDocumentStore();
  const { navigateIntent } = useRouter();
  const client = useClient({ apiVersion: "2024-08-01" });
  const [isDuplicating, setIsDuplicating] = useState(false);

  const currentDoc =
    ((draft || published || null) as {
      title?: string;
    } | null) || null;

  const handleDuplicate = useCallback(async () => {
    try {
      setIsDuplicating(true);

      const duplicateId = createDuplicateId();
      const duplicateSuccess = firstValueFrom(
        documentStore.pair
          .operationEvents(id, type)
          .pipe(filter((event) => event.op === "duplicate" && event.type === "success")),
      );

      duplicate.execute(duplicateId);
      await duplicateSuccess;

      await client
        .patch(duplicateId)
        .set({
          title: currentDoc?.title ? `${currentDoc.title} (copie)` : "Nouvel article SEO",
          featured: false,
          publishedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })
        .unset(["slug"])
        .commit();

      navigateIntent("edit", { id: duplicateId, type });
      onComplete();
    } finally {
      setIsDuplicating(false);
    }
  }, [client, currentDoc?.title, documentStore.pair, duplicate, id, navigateIntent, onComplete, type]);

  if (type !== "post") return null;

  return {
    icon: CopyPlus,
    disabled: isDuplicating || Boolean(duplicate.disabled),
    label: isDuplicating ? "Duplication en cours..." : "Dupliquer en brouillon SEO",
    title: duplicate.disabled
      ? "La duplication n'est pas disponible pour ce document."
      : "Cree une copie prete a retravailler avec une date mise a jour et un slug vide.",
    onHandle: handleDuplicate,
    group: ["default", "paneActions"],
  };
};

duplicateAsSeoDraftAction.action = "duplicate";
