import { useAddPopup, useEditPopup, useTimezoneRefetch } from "@/app/store";
import { act, renderHook } from "@testing-library/react";

describe("Zustand Stores", () => {
  describe("useAddPopup", () => {
    it("devrait gérer l'ouverture et fermeture du popup d'ajout", () => {
      const { result } = renderHook(() => useAddPopup());

      // État initial
      expect(result.current.isAddOpen).toBe(false);

      // Ouvrir le popup
      act(() => {
        result.current.onAddOpenChange();
      });
      expect(result.current.isAddOpen).toBe(true);

      // Fermer le popup
      act(() => {
        result.current.onAddOpenChange();
      });
      expect(result.current.isAddOpen).toBe(false);
    });
  });

  describe("useEditPopup", () => {
    it("devrait gérer les données d'édition", () => {
      const { result } = renderHook(() => useEditPopup());

      // État initial
      expect(result.current.isEditOpen).toBe(false);
      expect(result.current.labelEdit).toBe("");
      expect(result.current.zoneCodeEdit).toBe("");
      expect(result.current.idEditTz).toBe(null);

      // Définir les données d'édition
      act(() => {
        result.current.setEditData(1, "Paris", "Europe/Paris");
      });

      expect(result.current.isEditOpen).toBe(true);
      expect(result.current.labelEdit).toBe("Paris");
      expect(result.current.zoneCodeEdit).toBe("Europe/Paris");
      expect(result.current.idEditTz).toBe(1);
    });
  });

  describe("useTimezoneRefetch", () => {
    it("devrait stocker et récupérer la fonction de refetch", () => {
      const { result } = renderHook(() => useTimezoneRefetch());
      const mockRefetch = jest.fn();

      // État initial
      expect(result.current.refetchTimezones).toBe(null);

      // Définir la fonction de refetch
      act(() => {
        result.current.setRefetchTimezones(mockRefetch);
      });

      expect(result.current.refetchTimezones).toBe(mockRefetch);
    });
  });
});
