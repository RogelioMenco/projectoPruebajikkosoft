import React, { useState } from 'react';
import { Database, Table, Key, Link, Copy, Check } from 'lucide-react';
import { DATABASE_SCHEMA, CREATE_TABLES_SQL } from '../data/databaseSchema';

const DatabaseSchema: React.FC = () => {
  const [copiedSql, setCopiedSql] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  const getColumnIcon = (column: any) => {
    if (column.primaryKey) return <Key className="w-4 h-4 text-yellow-500" />;
    if (column.foreignKey) return <Link className="w-4 h-4 text-blue-500" />;
    return <div className="w-4 h-4" />;
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <Database className="w-8 h-8 text-blue-600 mr-3" />
          <h2 className="text-3xl font-bold text-gray-800">Esquema de Base de Datos</h2>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Diseño completo de base de datos para una plataforma de blogs con usuarios, 
          publicaciones, comentarios y sistema de etiquetas.
        </p>
      </div>

      {/* Diagrama de relaciones */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border">
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <Table className="w-5 h-5 mr-2 text-blue-600" />
          Diagrama de Relaciones
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(DATABASE_SCHEMA).map(([key, table]) => (
            <div key={key} className="bg-white p-4 rounded-lg shadow-sm border">
              <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                <Table className="w-4 h-4 mr-1 text-gray-600" />
                {table.tableName}
              </h4>
              <div className="space-y-1 text-sm">
                {Object.entries(table.columns).slice(0, 4).map(([colName, colInfo]: [string, any]) => (
                  <div key={colName} className="flex items-center text-gray-600">
                    {getColumnIcon(colInfo)}
                    <span className="ml-2 truncate">{colName}</span>
                  </div>
                ))}
                {Object.keys(table.columns).length > 4 && (
                  <div className="text-gray-400 text-xs">
                    +{Object.keys(table.columns).length - 4} más...
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detalles de las tablas */}
      <div className="grid gap-6">
        {Object.entries(DATABASE_SCHEMA).map(([key, table]) => (
          <div key={key} className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <Table className="w-5 h-5 mr-2 text-blue-600" />
                {table.tableName}
              </h3>
              <p className="text-gray-600 text-sm mt-1">{table.description}</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Columna
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tipo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Restricciones
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Descripción
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {Object.entries(table.columns).map(([colName, colInfo]: [string, any]) => (
                    <tr key={colName} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getColumnIcon(colInfo)}
                          <span className="ml-2 text-sm font-medium text-gray-900">
                            {colName}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        <code className="bg-gray-100 px-2 py-1 rounded text-xs">
                          {colInfo.type}
                        </code>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <div className="space-y-1">
                          {colInfo.primaryKey && (
                            <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                              PK
                            </span>
                          )}
                          {colInfo.foreignKey && (
                            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                              FK: {colInfo.foreignKey}
                            </span>
                          )}
                          {colInfo.unique && (
                            <span className="inline-block bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                              UNIQUE
                            </span>
                          )}
                          {colInfo.notNull && (
                            <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                              NOT NULL
                            </span>
                          )}
                          {colInfo.default && (
                            <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                              DEFAULT
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {colInfo.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* SQL Script */}
      <div className="bg-gray-900 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-gray-800">
          <h3 className="text-lg font-semibold text-white flex items-center">
            <Database className="w-5 h-5 mr-2" />
            Script SQL Completo
          </h3>
          <button
            onClick={() => copyToClipboard(CREATE_TABLES_SQL)}
            className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {copiedSql ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copiado
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copiar SQL
              </>
            )}
          </button>
        </div>
        <div className="p-6 overflow-x-auto">
          <pre className="text-green-400 text-sm leading-relaxed">
            <code>{CREATE_TABLES_SQL}</code>
          </pre>
        </div>
      </div>

      {/* Características del diseño */}
      <div className="bg-blue-50 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-blue-900 mb-4">
          Características del Diseño
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Escalabilidad</h4>
            <ul className="space-y-1 text-blue-700">
              <li>• UUIDs como claves primarias</li>
              <li>• Índices optimizados para consultas frecuentes</li>
              <li>• Estructura normalizada</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Funcionalidades</h4>
            <ul className="space-y-1 text-blue-700">
              <li>• Sistema de comentarios anidados</li>
              <li>• Etiquetas flexibles para categorización</li>
              <li>• Estados de publicación (draft/published/archived)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Integridad</h4>
            <ul className="space-y-1 text-blue-700">
              <li>• Claves foráneas con CASCADE</li>
              <li>• Restricciones CHECK para validación</li>
              <li>• Campos únicos donde corresponde</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Rendimiento</h4>
            <ul className="space-y-1 text-blue-700">
              <li>• Índices en campos de búsqueda</li>
              <li>• Contadores desnormalizados (likes, views)</li>
              <li>• Timestamps para auditoría</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseSchema;