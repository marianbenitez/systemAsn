export const honorariosData = {
  "metadata": {
    "entidad": "Asociación Sanjuanina de Nutrición",
    "tipo_documento": "Nomenclador de Honorarios Mínimos Éticos",
    "fecha_vigencia": "2025-06-01",
    "fecha_extraccion": "2025-11-10",
    "valor_asmenut": 5000,
    "moneda": "ARS",
    "periodo_actualizacion": "No supera los tres meses",
    "fuentes": [
      "https://asociacionsanjuaninadenutricion.org.ar/honorarios.html",
      "Actualización_de_nomenclador_HME_JUNIO_2025_ASN.pdf"
    ]
  },
  "conceptos": {
    "honorario_minimo_etico": "Retribución mínima establecida que debe percibir un profesional por el trabajo realizado para con un paciente y/o institución que lo requiere, ya sea éste de carácter público o privado",
    "unidad_asmenut": "Unidad monetaria establecida para calcular honorarios profesionales",
    "formula_calculo": "Honorario mínimo = Valor ASMENUT × Unidades ASMENUT de la actividad",
    "nota_importante": "Cada profesional podrá acordar un monto SUPERIOR al mínimo sugerido, acorde a su experiencia, especialización u otras especificaciones éticas consideradas"
  },
  "areas": {
    "consultorio_privado": {
      "nombre": "Actividad Privada en Consultorio Presencial/Online",
      "actividades": {
        "consulta": {
          "descripcion": "Consulta (anamnesis y controles)",
          "unidades_asmenut": 5,
          "monto_total": 25000,
          "notas": [
            "La consulta nutricional es un acto que el/la Nutricionista llevará a cabo de acuerdo a la necesidad de cada caso",
            "Se utiliza para ponderar el valor de los controles"
          ]
        },
        "plan_alimentario": {
          "descripcion": "Plan Alimentario",
          "unidades_asmenut": 6,
          "monto_total": 30000
        },
        "consulta_online": {
          "descripcion": "Consulta Online",
          "unidades_asmenut": 4,
          "monto_total": 20000
        },
        "modulo_8_consultas": {
          "descripcion": "Módulo 8 consultas mínimo",
          "unidades_asmenut": 35,
          "monto_total": 175000,
          "notas": [
            "Puede incluir: anamnesis y controles",
            "Se sugiere proponer un tratamiento prolongado que contemple un mínimo de 8 consultas",
            "Puede ser abonado según disposición de cada profesional",
            "Las consultas caducarán en un período de tiempo previamente acordado"
          ]
        },
        "modulo_4_consultas": {
          "descripcion": "Módulos 4 consultas",
          "unidades_asmenut": 18,
          "monto_total": 90000,
          "notas": [
            "Puede incluir: anamnesis y controles"
          ]
        },
        "soporte_nutricional": {
          "descripcion": "Soporte nutricional ambulatorio",
          "unidades_asmenut": 10,
          "monto_total": 50000
        },
        "valoracion_antropometrica": {
          "descripcion": "Valoración nutricional por antropometría (con entrega de informe)",
          "unidades_asmenut": 8,
          "monto_total": 40000,
          "notas": [
            "Antropometría ISAK 1- ISAK 2 se suma al valor de la consulta",
            "Incluye Inbody o similares"
          ]
        }
      }
    },
    "discapacidad_tca": {
      "nombre": "Actividad Privada - Área Discapacidad/Trastorno de la Conducta Alimentaria",
      "actividades": {
        "modulo_simple": {
          "descripcion": "Módulo simple (4 consultas mensuales)",
          "unidades_asmenut": 18,
          "monto_total": 90000
        },
        "modulo_intensivo": {
          "descripcion": "Módulo Intensivo (8 consultas mensuales)",
          "unidades_asmenut": 30,
          "monto_total": 150000
        },
        "entrevistas_interdisciplinarias": {
          "descripcion": "Entrevistas o reuniones interdisciplinarias (por hora)",
          "unidades_asmenut": 6,
          "monto_total": 30000
        }
      }
    },
    "atencion_domicilio": {
      "nombre": "Atención Privada en Domicilio",
      "actividades": {
        "consulta_domicilio": {
          "descripcion": "Consulta domicilio",
          "unidades_asmenut": 8,
          "monto_total": 40000,
          "notas": [
            "El/la nutricionista deberá considerar la complejidad del caso, periodicidad en la asistencia, etc.",
            "Se debe sumar un costo extra por viáticos (distancia, peajes)"
          ]
        },
        "modulo_4_consultas": {
          "descripcion": "Módulos 4 consultas",
          "unidades_asmenut": 26,
          "monto_total": 130000
        },
        "modulo_8_consultas": {
          "descripcion": "Módulos 8 consultas mínimo",
          "unidades_asmenut": 43,
          "monto_total": 215000
        }
      }
    },
    "instituciones_privadas": {
      "nombre": "Actividad en Sanatorios, Clínicas, Hospitales y Otras Empresas",
      "tipo": "relacion_dependencia",
      "actividades": {
        "40hs_semanales": {
          "descripcion": "40 hs semanales (lunes a viernes - 8 hs)",
          "unidades_asmenut": 450,
          "monto_hora": 56250,
          "monto_mensual_estimativo": 2250000
        },
        "30hs_semanales": {
          "descripcion": "30 hs semanales (lunes a viernes - 6 hs)",
          "unidades_asmenut": 350,
          "monto_hora": 58333,
          "monto_mensual_estimativo": 1750000
        },
        "20hs_semanales": {
          "descripcion": "20 hs semanales (lunes a viernes - 4 hs)",
          "unidades_asmenut": 250,
          "monto_hora": 62500,
          "monto_mensual_estimativo": 1250000
        },
        "dia_completo": {
          "descripcion": "Valor del día, jornada laboral de lunes a viernes (8 h)",
          "unidades_asmenut": 30,
          "monto_dia": 18750,
          "monto_total": 150000
        },
        "fines_semana_feriados": {
          "descripcion": "Sábados, domingos y feriados (valor de la hora)",
          "unidades_asmenut": 15,
          "monto_hora": 75000
        }
      },
      "gestion_servicios": {
        "jefe_servicio": {
          "descripcion": "Jefe del servicio x 40 hs semanales (instituciones NO relacionadas a la salud)",
          "unidades_asmenut": 450,
          "monto_hora": 56250,
          "monto_mensual_estimativo": 2250000
        },
        "gestion_alimentacion": {
          "descripcion": "Actividad en servicio de alimentación/gestión 40 h semanales",
          "unidades_asmenut": 400,
          "monto_hora": 50000,
          "monto_mensual_estimativo": 2000000,
          "notas": [
            "Según convenio colectivo de trabajo de cada provincia y sindicato (Gastronómicos, ATSA, etc.)"
          ]
        }
      }
    },
    "empresas_industriales": {
      "nombre": "Empresas mineras/petroleras/agropecuarias/de la construcción/alimentarias/otras",
      "actividades": {
        "planificacion_menu": {
          "descripcion": "Planificación de menú cíclico por quincena",
          "unidades_asmenut": 90,
          "monto_total": 450000
        },
        "educacion_nutricional": {
          "descripcion": "Educación alimentaria nutricional por hora",
          "unidades_asmenut": 6,
          "monto_total": 30000
        },
        "auditoria_externa_hora": {
          "descripcion": "Auditoría externa por hora",
          "unidades_asmenut": 10,
          "monto_total": 50000
        },
        "auditoria_externa_dia": {
          "descripcion": "Auditoría externa con permanencia por día",
          "unidades_asmenut": 15,
          "monto_total": 75000,
          "notas": ["Incluye vianda y viático"]
        },
        "asistencia_clinica": {
          "descripcion": "Asistencia clínica en base por hora",
          "unidades_asmenut": 8,
          "monto_total": 40000
        }
      }
    },
    "organismos_publicos": {
      "nombre": "Actividad en Organismos Públicos (Ministerios - Municipios - CAPS - SAPS)",
      "actividades": {
        "40hs_semanales": {
          "descripcion": "40 hs semanales (lunes a viernes - 8 hs)",
          "unidades_asmenut": 450,
          "monto_hora": 45000,
          "monto_mensual_estimativo": 1800000
        },
        "30hs_semanales": {
          "descripcion": "30 hs semanales (lunes a viernes - 6 hs)",
          "unidades_asmenut": 350,
          "monto_hora": 46667,
          "monto_mensual_estimativo": 1400000
        },
        "20hs_semanales": {
          "descripcion": "20 hs semanales (lunes a viernes - 4 hs)",
          "unidades_asmenut": 250,
          "monto_hora": 50000,
          "monto_mensual_estimativo": 1000000
        },
        "dia_completo": {
          "descripcion": "Valor del día, jornada laboral de lunes a viernes (8 h)",
          "unidades_asmenut": 30,
          "monto_dia": 15000,
          "monto_total": 120000
        },
        "fines_semana_feriados": {
          "descripcion": "Sábados, domingos y feriados (valor de la hora)",
          "unidades_asmenut": 15,
          "monto_hora": 60000
        }
      },
      "incrementos_antiguedad": {
        "inicial_1_3_años": "Como figura en la categoría del nomenclador",
        "4_7_años": "5% más del valor del nomenclador",
        "8_10_años": "10% más del valor del nomenclador",
        "11_15_años": "15% más del valor del nomenclador",
        "16_años_adelante": "18% más del valor del nomenclador"
      }
    },
    "instituciones_salud_privadas": {
      "nombre": "Actividad en Instituciones Privadas de Salud",
      "subsecciones": {
        "guarderias_geriatricos": {
          "nombre": "Guarderías - geriátricos - neuropsiquiátricos - hogares de día - instituciones para personas con discapacidad",
          "actividades": {
            "minimo_4hs": {
              "descripcion": "Mínimo 4 horas semanales/máximo 30 usuarios. Valor mensual",
              "unidades_asmenut": 100,
              "monto_mensual": 500000
            },
            "minimo_10hs": {
              "descripcion": "Mínimo 10 h semanales/máximo 50 usuarios. Valor mensual",
              "unidades_asmenut": 220,
              "monto_mensual": 1100000
            },
            "10hs_extras": {
              "descripcion": "Cada 10 h semanales extras. Valor mensual",
              "unidades_asmenut": 200,
              "monto_mensual": 1000000
            },
            "10_usuarios_extras": {
              "descripcion": "Cada 10 usuarios (mayor a 50). Valor mensual",
              "unidades_asmenut": 30,
              "monto_mensual": 150000
            },
            "adaptacion_menu": {
              "descripcion": "Adaptación y/o actualización de menú institucional (c/fecha de vigencia/mínimo 1 vez al año)",
              "unidades_asmenut": 50,
              "monto_total": 250000
            }
          },
          "notas": [
            "Actividad del Lic. en Nutrición en neurorehabilitación incluye: Diagnóstico nutricional integral de la Persona con Discapacidad (PcD)",
            "Incluye: tipo y grado de discapacidad, patologías asociadas, presencia de trastorno deglutorio; hábitos/costumbres; conducta alimentaria; estado nutricional",
            "En caso de nro. de horas/usuarios intermedias se calculará porcentaje"
          ]
        },
        "centros_dialisis": {
          "nombre": "Centros de diálisis (todos los valores expresados mensualmente)",
          "actividades": {
            "consulta_hora": {
              "descripcion": "Consulta en centros de diálisis/hora",
              "unidades_asmenut": 8,
              "monto_total": 40000
            },
            "10hs_semanales": {
              "descripcion": "Cada 10 hs semanales",
              "unidades_asmenut": 220,
              "monto_mensual": 1100000
            },
            "12hs_semanales": {
              "descripcion": "12 hs. Semanales",
              "unidades_asmenut": 240,
              "monto_mensual": 1200000
            },
            "18hs_semanales": {
              "descripcion": "18 hs. Semanales",
              "unidades_asmenut": 300,
              "monto_mensual": 1500000
            }
          }
        }
      }
    },
    "docencia": {
      "nombre": "Actividad en Docencia (valores expresados por hora reloj)",
      "actividades": {
        "nivel_secundario": {
          "descripcion": "Actividad de docencia nivel secundario",
          "unidades_asmenut": 3,
          "monto_hora": 15000
        },
        "nivel_terciario": {
          "descripcion": "Actividad de docencia nivel terciario",
          "unidades_asmenut": 4,
          "monto_hora": 20000
        },
        "universitaria_grado": {
          "descripcion": "Actividad de docencia universitaria de grado",
          "unidades_asmenut": 6,
          "monto_hora": 30000
        },
        "universitaria_posgrado": {
          "descripcion": "Actividad de docencia universitaria de posgrado",
          "unidades_asmenut": 10,
          "monto_hora": 50000
        },
        "comunidad_secuencial_50": {
          "descripcion": "Actividad educativa dirigida a la comunidad general, secuencial (hasta 50 personas)",
          "unidades_asmenut": 6,
          "monto_hora": 30000
        },
        "comunidad_ocasional_50": {
          "descripcion": "Actividad educativa dirigida a la comunidad general, ocasional (hasta 50 personas)",
          "unidades_asmenut": 8,
          "monto_hora": 40000
        },
        "profesionales_secuencial_50": {
          "descripcion": "Actividad educativa dirigida a grupos específicos (profesionales, empresas) secuencial (hasta 50 personas)",
          "unidades_asmenut": 9,
          "monto_hora": 45000
        },
        "profesionales_ocasional_50": {
          "descripcion": "Actividad educativa dirigida a grupos específicos (profesionales, empresas) ocasional (hasta 50 personas)",
          "unidades_asmenut": 7,
          "monto_hora": 35000
        },
        "comunidad_secuencial_mas50": {
          "descripcion": "Actividad educativa dirigida a la comunidad general, secuencial (más de 50 personas)",
          "unidades_asmenut": 7,
          "monto_hora": 35000
        },
        "comunidad_ocasional_mas50": {
          "descripcion": "Actividad educativa dirigida a la comunidad general, ocasional (más de 50 personas)",
          "unidades_asmenut": 9,
          "monto_hora": 45000
        },
        "profesionales_secuencial_mas50": {
          "descripcion": "Actividad educativa dirigida a grupos específicos (profesionales, empresas) secuencial (más de 50 personas)",
          "unidades_asmenut": 8,
          "monto_hora": 40000
        },
        "profesionales_ocasional_mas50": {
          "descripcion": "Actividad educativa dirigida a grupos específicos (profesionales, empresas) ocasional (más de 50 personas)",
          "unidades_asmenut": 10,
          "monto_hora": 50000
        }
      }
    },
    "investigacion": {
      "nombre": "Actividad en Investigación (mensual, por el tiempo que dure el proyecto)",
      "actividades": {
        "coordinador_director": {
          "descripcion": "Coordinador/Director - Gestiona y organiza estudios de investigación",
          "unidades_asmenut": 500,
          "monto_mensual": 2500000
        },
        "asesor": {
          "descripcion": "Asesor - Asesora sobre diseño de protocolos, metodología, análisis estadístico",
          "unidades_asmenut": 400,
          "monto_mensual": 2000000
        },
        "investigador_principal": {
          "descripcion": "Investigador principal - Responsable de la dirección científica/técnica del proyecto",
          "unidades_asmenut": 320,
          "monto_mensual": 1600000
        },
        "investigador_asociado": {
          "descripcion": "Investigador asociado - Docente investigador con al menos 5 años en investigación",
          "unidades_asmenut": 300,
          "monto_mensual": 1500000
        },
        "investigador_colaborador": {
          "descripcion": "Investigador colaborador - Desarrolla labores de colaboración con grupo de investigación",
          "unidades_asmenut": 260,
          "monto_mensual": 1300000
        },
        "investigador_junior": {
          "descripcion": "Investigador junior - Colaboración con menos de 3 años de investigación",
          "unidades_asmenut": 230,
          "monto_mensual": 1150000
        },
        "colaborador_incidencia": {
          "descripcion": "Colaborador en proyectos de incidencia",
          "unidades_asmenut": 200,
          "monto_mensual": 1000000
        }
      },
      "incrementos": {
        "con_posgrado_especialidad": "10% adicional",
        "con_maestria_doctorado": "15% adicional"
      }
    },
    "direccion_tecnica_alimentos": {
      "nombre": "Dirección Técnica de Alimentos y Desarrollo de Productos",
      "subsecciones": {
        "direccion_tecnica": {
          "nombre": "Dirección técnica (Según CAA o normativa vigente)",
          "actividades": {
            "20hs_semanales": {
              "descripcion": "20 hs semanales (lunes a viernes - 4 hs)",
              "unidades_asmenut": 300,
              "monto_mensual": 1500000
            },
            "30hs_semanales": {
              "descripcion": "30 hs semanales (lunes a viernes - 6 hs)",
              "unidades_asmenut": 400,
              "monto_mensual": 2000000
            },
            "40hs_semanales": {
              "descripcion": "40 hs semanales (lunes a viernes - 8 hs)",
              "unidades_asmenut": 500,
              "monto_mensual": 2500000
            },
            "asesorias": {
              "descripcion": "Asesorías",
              "unidades_asmenut": 250,
              "monto_total": 1250000
            },
            "capacitador": {
              "descripcion": "Capacitador (Carnet de manipulación de alimentos) por hora",
              "unidades_asmenut": 6,
              "monto_hora": 30000
            }
          }
        },
        "inscripcion_rotulado": {
          "nombre": "Inscripción/rotulado de alimentos (por registro)",
          "actividades": {
            "inscripcion_rne_rnpa": {
              "descripcion": "Inscripción RNE - RNPA",
              "unidades_asmenut": 300,
              "monto_total": 1500000
            },
            "reinscripcion": {
              "descripcion": "Reinscripción RNE/RNPA",
              "unidades_asmenut": 200,
              "monto_total": 1000000
            },
            "rotulado_basico": {
              "descripcion": "Rotulado nutricional básico",
              "unidades_asmenut": 250,
              "monto_total": 1250000
            },
            "rotulado_con_inscripcion": {
              "descripcion": "Rotulado nutricional con inscripción del producto",
              "unidades_asmenut": 500,
              "monto_total": 2500000
            },
            "rotulado_claims": {
              "descripcion": "Rotulado nutricional adicional (claims)",
              "unidades_asmenut": 100,
              "monto_total": 500000
            },
            "desarrollo_producto": {
              "descripcion": "Desarrollo de producto alimenticio (fórmula nutricional)",
              "unidades_asmenut": 500,
              "monto_total": 2500000
            },
            "reformulacion": {
              "descripcion": "Asesoramiento de producto (reformulación)",
              "unidades_asmenut": 150,
              "monto_total": 750000
            }
          }
        },
        "manuales": {
          "nombre": "Elaboración de manuales (POES/BPM/HACCP/ISO)",
          "actividades": {
            "manual_poes": {
              "descripcion": "Manual POES (índice o sintético, desarrollado)",
              "unidades_asmenut": 300,
              "monto_total": 1500000
            },
            "manual_bpm": {
              "descripcion": "Manual BPM (índice o sintético, desarrollado)",
              "unidades_asmenut": 300,
              "monto_total": 1500000
            },
            "manual_haccp": {
              "descripcion": "Manual HACCP (índice o sintético, desarrollado)",
              "unidades_asmenut": 350,
              "monto_total": 1750000
            }
          }
        },
        "auditorias": {
          "nombre": "Auditorías",
          "actividades": {
            "auditoria_productos": {
              "descripcion": "Auditoría de productos (RNPA)",
              "unidades_asmenut": 41,
              "monto_total": 205000
            },
            "auditoria_establecimiento": {
              "descripcion": "Auditoría establecimiento (RNE)",
              "unidades_asmenut": 28,
              "monto_total": 140000
            },
            "auditoria_integral": {
              "descripcion": "Auditoría integral manuales de procedimiento",
              "unidades_asmenut": 200,
              "monto_total": 1000000
            }
          }
        }
      }
    },
    "peritajes": {
      "nombre": "Peritajes",
      "actividades": {
        "peritaje_nutricional": {
          "descripcion": "Peritaje nutricional",
          "unidades_asmenut": 100,
          "monto_total": 500000
        },
        "peritaje_con_viaticos": {
          "descripcion": "Peritaje nutricional (con viáticos)",
          "unidades_asmenut": 150,
          "monto_total": 750000
        }
      }
    },
    "encuestas_alimentarias": {
      "nombre": "Encuestas Alimentarias",
      "actividades": {
        "coordinador": {
          "descripcion": "Coordinador de encuesta. 40 horas semanales de lunes a viernes (no incluido viáticos y traslado)",
          "unidades_asmenut": 400,
          "monto_mensual": 2000000
        },
        "supervisor_campo": {
          "descripcion": "Supervisor de campo",
          "unidades_asmenut": 300,
          "monto_mensual": 1500000
        },
        "encuesta_hora": {
          "descripcion": "Encuestas alimentarias. Valor de la hora sin antropometría",
          "unidades_asmenut": 8,
          "monto_hora": 40000
        },
        "encuesta_antropometria_mensual": {
          "descripcion": "Encuesta con antropometría (con contrato mensual, hasta 20 h/sem). Valor mensual",
          "unidades_asmenut": 390,
          "monto_mensual": 1950000
        },
        "encuesta_antropometria_unidad": {
          "descripcion": "Encuesta con antropometría (valor por encuesta realizada)",
          "unidades_asmenut": 10,
          "monto_total": 50000
        },
        "carga_resultados": {
          "descripcion": "Carga de resultados por encuesta (codificación) en el sistema",
          "unidades_asmenut": 4,
          "monto_total": 20000
        }
      },
      "notas": [
        "Agregar acompañante de seguridad en zonas rojas/peligrosas"
      ]
    },
    "comunicacion": {
      "nombre": "Actividades de Comunicación",
      "actividades": {
        "radio_tv_streaming": {
          "descripcion": "Participación en actividades de radio, televisión, streaming (columna, intervención sincrónica). Por hora",
          "unidades_asmenut": 20,
          "monto_hora": 100000,
          "notas": [
            "Se estima que esta actividad requiere entre 2 - 4 horas de preparación"
          ]
        },
        "prensa_escrita": {
          "descripcion": "Desarrollo/escritura de producto para prensa escrita. Por artículo",
          "unidades_asmenut": 25,
          "monto_total": 125000,
          "notas": [
            "Se estima que esta actividad requiere entre 4 - 8 horas de preparación"
          ]
        },
        "contenido_redes": {
          "descripcion": "Elaboración de contenido para redes sociales. Por hora",
          "unidades_asmenut": 8,
          "monto_hora": 40000
        },
        "manejo_redes": {
          "descripcion": "Manejo de redes sociales (creación de cuentas, actualización, subir contenidos, interacción). Por hora",
          "unidades_asmenut": 4,
          "monto_hora": 20000
        }
      }
    }
  }
} as const;

export type HonorariosData = typeof honorariosData;
