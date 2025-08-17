interface Empleado {
  empleadoId: number;
  numero: string;
  nombres: string;
  apellidos: string;
  documento: string;
  tipoDocumento: string;
  fechaNacimiento: string;
  genero: string;
  estadoCivil: string;
  telefono: string;
  emailCorporativo: string;
  direccion: string;
  fechaIngreso: string;
  estado: string;
  cargo: string;
  departamento: string;
}

interface ApiResponse {
  data: {
    contenido: Empleado[];
    paginaActual: number;
    tamanio: number;
    totalElementos: number;
    totalPaginas: number;
    primera: boolean;
    ultima: boolean;
    vacia: boolean;
  };
}
