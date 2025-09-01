import { create } from "zustand";

type EditPopupProps = {
  isEditOpen: boolean;
  labelEdit: string;
  zoneCodeEdit: string;
  idEditTz: number | null;
  setEditData: (id: number, label: string, zoneCode: string) => void;
  onEditOpenChange: () => void;
};

type DetailPopupProps = {
  isDetailOpen: boolean;
  idDetailTz: number | null;
  changeIdDetailTz: (id: number) => void;
  onDetailOpenChange: () => void;
};

type AddPopupProps = {
  isAddOpen: boolean;
  onAddOpenChange: () => void;
};

type TimezoneRefetchProps = {
  refetchTimezones: (() => void) | null;
  setRefetchTimezones: (refetchFn: () => void) => void;
};

export const useEditPopup = create<EditPopupProps>((set) => ({
  isEditOpen: false,
  labelEdit: "",
  zoneCodeEdit: "",
  idEditTz: null,
  setEditData: (id: number, label: string, zoneCode: string) => {
    set(() => ({
      idEditTz: id,
      labelEdit: label,
      zoneCodeEdit: zoneCode,
      isEditOpen: true,
    }));
  },
  onEditOpenChange: () =>
    set((state) => ({
      isEditOpen: !state.isEditOpen,
    })),
}));

export const useDetailPopup = create<DetailPopupProps>((set) => ({
  isDetailOpen: false,
  idDetailTz: null,
  changeIdDetailTz: (id: number) => {
    set(() => ({
      idDetailTz: id,
    }));
  },
  onDetailOpenChange: () =>
    set((state) => ({
      isDetailOpen: !state.isDetailOpen,
    })),
}));

export const useAddPopup = create<AddPopupProps>((set) => ({
  isAddOpen: false,
  onAddOpenChange: () =>
    set((state) => ({
      isAddOpen: !state.isAddOpen,
    })),
}));

export const useTimezoneRefetch = create<TimezoneRefetchProps>((set) => ({
  refetchTimezones: null,
  setRefetchTimezones: (refetchFn: () => void) =>
    set(() => ({
      refetchTimezones: refetchFn,
    })),
}));
