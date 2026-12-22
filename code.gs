const CONFIG = Object.freeze({
  DRIVE_FOLDER_ID: '1lR052Ocn1ABgiT-9-Qqm2W0VefvIYLCu',
  MIGRATION_TARGET_FOLDER_ID: '11J6qWQGeLIrR0MJiGLwrop5ah30NNT6U',
  DATABASE_NAME: '_Drawing Search Index',
  DATABASE_SPREADSHEET_ID: '1-YCdSSi8AfHua-JBF5Nr1zKs6De9ndWkNJ_ZxRS_LWg',
  INITIAL_INDEX_SHEET_ID: 1324223456,
  ACTIVE_INDEX_SHEET_NAME: 'Buzai',
  LEGACY_ACTIVE_INDEX_SHEET_NAME: 'Dữ Liệu Bản Vẽ',
  LEGACY_ROUTING_MANIFEST_SHEET_NAME: 'Phân loại file nguồn',
  STAGING_INDEX_SHEET_NAME: 'Index_build',
  BUILD_MANIFEST_SHEET_NAME: 'Manifest_build',
  BUILD_PROGRESS_SHEET_NAME: 'Sheet_build',
  BUILD_FOLDER_QUEUE_SHEET_NAME: 'Folder_queue_build',
  BUILD_CANDIDATES_SHEET_NAME: 'Candidate_build',
  EXPORT_FOLDER_ID: '1g1vW667AYjr8ldtkZcdWjLnVNnyT80s5',
  EXPORT_SPREADSHEET_NAME: 'Dữ Liệu Bản Vẽ - Export',
  DATA_HEADERS: [
    'Source File ID', 'Source File', 'Sheet', 'Row', 'Product Code Prefix',
    'Item No', 'Item Name', 'Profile No', 'Drawing No', 'Quantity',
    'Design Value', 'Source URL', 'Folder ID', 'Folder Name',
    'Ngày cập nhật', 'Version',
    'Product color 1', 'Product color 2', 'Product color 3',
    'Product color 4', 'Product color 5', 'Product color 6',
    'Product Code Color', 'Material No'
  ],
  PDF_METADATA_HEADERS: [
    'No.',
    '資 材 名 / material name',
    '仕 様 / size',
    '部品コード / parts code',
    '使 用 箇 所 / point for use',
    '使 用 区 分 / division for use',
    '備 考 / remarks'
  ],
  PDF_OCR_TEXT_HEADER: 'PDF OCR Text',
  OLDER_DATABASE_NAME: '_Drawing Search Older',
  OLDER_DATABASE_SPREADSHEET_ID: '1GRN_n2MsE2jlN_IjgI8SJ0qxElBSMBEvwSp2gVQxwgg',
  OLDER_DATA_SHEET_ID: 0,
  OLDER_DATA_SHEET_NAMES: {
    buzai: 'Data Older Buzai',
    cfcpcList: 'Data Older CFCPCList',
    v2: 'Data Older V2'
  },
  RECORD_PARSER_VERSION: '10',
  OLDER_FOLDER_NAME: 'Older',
  ROUTING_SOURCE_FOLDER_ID: '1NOT4uFptLBf2btXuZ5gQmNs99ebwKMY8',
  ROUTING_SOURCE_FOLDER_IDS: {
    buzai: '1NOT4uFptLBf2btXuZ5gQmNs99ebwKMY8',
    cfcpcList: '13hwWPZDHFiWkAMZXu-IaoZPNUtTMNqdC',
    v2: '16j1TQqDiT30OHkKEm7onSix1SllGPfZX'
  },
  ROUTING_MANIFEST_SHEET_NAMES: {
    buzai: 'Nguồn Buzai',
    cfcpcList: 'Nguồn CFCPCList',
    v2: 'Nguồn V2'
  },
  CATALOG_INDEX_SHEET_NAMES: {
    buzai: 'Buzai',
    cfcpcList: 'CFCPCList',
    v2: 'V2'
  },
  CFCPC_LIST_SOURCE_START_COLUMN: 2,
  CFCPC_LIST_SOURCE_COLUMN_COUNT: 61,
  CFCPC_LIST_HEADER_ROWS: [18, 19, 20, 21],
  CFCPC_LIST_DATA_START_ROW: 22,
  ROUTING_MANIFEST_HEADERS: [
    'File ID', 'File name', 'Thư mục nguồn', 'MIME type',
    'Trạng thái', 'Product Code', 'Thư mục đích', 'Chi tiết'
  ],
  NOTE_SHEET_NAME: 'Note',
  NOTE_HEADERS: [
    'Loại bản vẽ', 'File ID', 'Tên bản vẽ', 'Product Code chưa cập nhật',
    'Thư mục đã phân loại', 'Trạng thái', 'Chi tiết', 'Source URL', 'Ngày cập nhật'
  ],
  ROUTING_MAP_SPREADSHEET_ID: '16SHSW4xnbfdyX1X1gUHo2cT8irCZY-zOcIYiyWLue3A',
  ROUTING_MAP_SHEET_NAME: 'EXT',
  ROUTING_OTHER_FOLDER_ID: '14fEyZi2MPHk_TeRYbn6zlNUewM7p6Kel',
  ROUTING_PRODUCT_FOLDER_OVERRIDES: {
    '8RCM05PNZZZZ': 'CB,CH',
    '8RCM05PHZZZZ': 'CB,CH'
  },
  ROUTING_STATE_KEY: 'DRAWING_ROUTING_STATE',
  ROUTING_STATUS_KEY: 'DRAWING_ROUTING_STATUS',
  ROUTING_WATCHDOG_KEY: 'DRAWING_ROUTING_WATCHDOG_AT',
  REPARSE_STATE_KEY: 'DRAWING_REPARSE_STATE',
  ROUTING_HANDLER: 'runScheduledDrawingRoutingTrigger',
  MAX_RESULTS: 25,
  INDEX_CACHE_CHUNK_ROWS: 100,
  SEARCH_CACHE_TTL_SECONDS: 21600,
  MAX_UPLOAD_BYTES: 35 * 1024 * 1024,
  CHUNK_MILLIS: 4 * 60 * 1000,
  INITIAL_CHUNK_MILLIS: 15 * 1000,
  RECORD_BATCH_SIZE: 1000,
  CONTINUATION_HANDLER: 'continueDriveIndexRefresh',
  MIGRATION_HANDLER: 'continueDriveFolderMigration',
  ROUTING_CHUNK_MILLIS: 210000,
  ROUTING_BATCH_SIZE: 15,
  ROUTING_MAX_FILE_ATTEMPTS: 2,
  ROUTING_STALE_AFTER_MILLIS: 3 * 60 * 1000,
  INDEX_SKIP_EXISTING_POLICY_VERSION: 10,
  SEARCH_LOOKAHEAD_PAGES: 8,
  COMPACT_SNAPSHOT_CHUNK_ROWS: 600,
  WEBAPP_BUILD_VERSION: 'v3.3-rbac-access-control'
});

function getInitialBootstrapData_() {
  const properties = PropertiesService.getScriptProperties();
  const email = Session.getActiveUser().getEmail() || '';
  const dataVersion = properties.getProperty('INDEX_DATA_VERSION') || '0';
  const cache = CacheService.getScriptCache();

  let folders = null;
  try {
    const cachedFolders = cache.get('drawing_folders_v2');
    if (cachedFolders) folders = JSON.parse(cachedFolders);
  } catch (error) {
    folders = null;
  }

  let indexStatus = null;
  try {
    const build = properties.getProperty('BUILD_STATE');
    if (build) {
      indexStatus = getIndexStatus('buzai');
    } else {
      const saved = properties.getProperty('INDEX_STATUS');
      const baseStatus = saved ? JSON.parse(saved) : { ok: true, state: 'ready', message: '' };
      const cachedCount = cache.get('record_count_v1_buzai_' + dataVersion);
      if (cachedCount !== null) {
        baseStatus.records = Number(cachedCount);
        indexStatus = baseStatus;
      }
    }
  } catch (error) {
    indexStatus = null;
  }

  let routingStatus = { status: 'not_started' };
  try {
    const serializedState = properties.getProperty(CONFIG.ROUTING_STATE_KEY);
    if (serializedState) {
      routingStatus = JSON.parse(serializedState);
    } else {
      const savedRouting = properties.getProperty(CONFIG.ROUTING_STATUS_KEY);
      if (savedRouting) routingStatus = JSON.parse(savedRouting);
    }
  } catch (error) {
    routingStatus = { status: 'not_started' };
  }

  return {
    buildVersion: CONFIG.WEBAPP_BUILD_VERSION,
    dataVersion: dataVersion,
    isBuilding: Boolean(properties.getProperty('BUILD_STATE')),
    user: { email: email },
    folders: folders,
    indexStatus: indexStatus,
    routingStatus: routingStatus
  };
}

function getWorkspaceBootstrap() {
  const access = getDrawingAccessStatus_();
  if (!access.allowed) {
    return {
      buildVersion: CONFIG.WEBAPP_BUILD_VERSION,
      blocked: true,
      user: { email: access.email || '' },
      access: access
    };
  }
  const data = getInitialBootstrapData_();
  data.blocked = false;
  data.access = access;
  return data;
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Tra Cứu Bản Vẽ Buzai')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function isCompatibleIndexHeader_(headers) {
  const legacyWidth = 16;
  const prefixMatches = headers.slice(0, legacyWidth).join('|') ===
    CONFIG.DATA_HEADERS.slice(0, legacyWidth).join('|');
  const extension = headers.slice(legacyWidth);
  const extensionMatches = extension.every(function (header, index) {
    return !header || header === CONFIG.DATA_HEADERS[legacyWidth + index];
  });
  return prefixMatches && extensionMatches;
}

function getCurrentUserInfo() {
  const access = requireDrawingAccess_('viewer');
  return { email: access.email || '', role: access.role || 'viewer' };
}

function setupDrawingSearch() {
  const folder = DriveApp.getFolderById(getDriveFolderId_());
  const database = ensureDatabaseSpreadsheet_();
  ensureCatalogStorageSheets_(database);
  const olderDatabase = ensureOlderDatabaseSpreadsheet_();
  const olderFolder = getOrCreateOlderFolder_();
  reconcileGoogleDriveCopyFilesInOlder_();
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === 'startDriveIndexRefresh' ||
      trigger.getHandlerFunction() === CONFIG.CONTINUATION_HANDLER) {
      ScriptApp.deleteTrigger(trigger);
    }
  });
  const properties = PropertiesService.getScriptProperties();
  properties.deleteProperty('BUILD_STATE');
  removeAbandonedBuildSheets_(database);
  removeLegacyOperationalSheets_(database);
  const activeId = Number(properties.getProperty('ACTIVE_INDEX_SHEET_ID'));
  const active = activeId ? getSheetById_(database, activeId) : null;
  const records = getTotalIndexedRecordCount_(database);
  recordStatus_({
    state: active ? 'ready' : 'not_ready',
    records: records,
    message: active
      ? 'Đang dùng chỉ mục hiện có. Không quét tự động khi mở web.'
      : 'Chưa có chỉ mục; bấm Quét lại Drive khi cần lập chỉ mục lần đầu.'
  });
  return {
    ok: true,
    folder: folder.getName(),
    databaseUrl: database.getUrl(),
    olderDatabaseUrl: olderDatabase.getUrl(),
    olderFolderUrl: olderFolder.getUrl(),
    message: 'Đã giữ nguyên chỉ mục hiện có và tắt lịch quét tự động. Dùng nút Quét lại Drive khi cần.'
  };
}

function setupDrawingCatalogSheets() {
  requireDrawingAccess_('admin');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Hệ thống đang cập nhật dữ liệu. Hãy thử lại sau.');
  }
  try {
    const database = ensureDatabaseSpreadsheet_();
    ensureCatalogStorageSheets_(database);
    return {
      ok: true,
      spreadsheetUrl: database.getUrl(),
      olderSpreadsheetUrl: ensureOlderDatabaseSpreadsheet_().getUrl(),
      sheetNames: Object.keys(CONFIG.CATALOG_INDEX_SHEET_NAMES)
        .reduce(function (names, routingType) {
          names.push(CONFIG.ROUTING_MANIFEST_SHEET_NAMES[routingType]);
          names.push(CONFIG.CATALOG_INDEX_SHEET_NAMES[routingType]);
          return names;
        }, []).concat([CONFIG.NOTE_SHEET_NAME]),
      olderSheetNames: Object.keys(CONFIG.OLDER_DATA_SHEET_NAMES).map(
        function (routingType) {
          return CONFIG.OLDER_DATA_SHEET_NAMES[routingType];
        }
      )
    };
  } finally {
    lock.releaseLock();
  }
}

function listDrawingFolders(forceRefresh) {
  requireDrawingAccess_('viewer');
  const cache = CacheService.getScriptCache();
  if (!forceRefresh) {
    try {
      const cached = cache.get('drawing_folders_v2');
      if (cached) return JSON.parse(cached);
    } catch (error) {
      Logger.log('Cache danh sách thư mục không hợp lệ: ' + error.message);
    }
  }
  const root = DriveApp.getFolderById(getDriveFolderId_());
  const folders = [];
  const seenIds = Object.create(null);
  const iterator = root.getFolders();
  while (iterator.hasNext()) {
    const folder = iterator.next();
    if (folder.getName() === CONFIG.OLDER_FOLDER_NAME) continue;
    seenIds[folder.getId()] = true;
    folders.push({ id: folder.getId(), name: folder.getName() });
  }
  if (CONFIG.ROUTING_OTHER_FOLDER_ID && !seenIds[CONFIG.ROUTING_OTHER_FOLDER_ID]) {
    try {
      const otherFolder = getRoutingOtherFolder_();
      folders.push({ id: otherFolder.getId(), name: otherFolder.getName() });
    } catch (error) {
      Logger.log('Không liệt kê được thư mục Other: ' + error.message);
    }
  }
  folders.sort(function (a, b) {
    return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
  });
  const result = { rootName: root.getName(), folders: folders };
  try {
    cache.put('drawing_folders_v2', JSON.stringify(result), CONFIG.SEARCH_CACHE_TTL_SECONDS);
  } catch (error) {
    Logger.log('Không lưu được cache thư mục: ' + error.message);
  }
  return result;
}

function listDrawingFiles(folderId, catalogType) {
  requireDrawingAccess_('viewer');
  const selectedType = catalogType ? normalizeCatalogType_(catalogType) : 'buzai';
  const requestedFolderId = String(folderId || '').trim();
  if (!requestedFolderId) throw new Error('Chưa chọn thư mục bản vẽ.');
  const dataVersion = PropertiesService.getScriptProperties()
    .getProperty('INDEX_DATA_VERSION') || '0';
  const cache = CacheService.getScriptCache();
  const cacheKey = 'folder_files_v1_' + selectedType + '_' + requestedFolderId + '_' + dataVersion;
  try {
    const cached = cache.get(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch (error) {
    Logger.log('Cache danh sách file không hợp lệ: ' + error.message);
  }

  const root = DriveApp.getFolderById(getDriveFolderId_());
  let selectedFolder = null;
  if (requestedFolderId === CONFIG.ROUTING_OTHER_FOLDER_ID) {
    selectedFolder = getRoutingOtherFolder_();
  } else {
    const folders = root.getFolders();
    while (folders.hasNext()) {
      const folder = folders.next();
      if (folder.getId() === requestedFolderId) {
        selectedFolder = folder;
        break;
      }
    }
  }
  if (!selectedFolder) {
    throw new Error('Thư mục đã chọn không còn nằm trong thư mục Drive hiện tại. Hãy tải lại danh sách.');
  }

  const files = [];
  collectDrawingFileOptions_(selectedFolder, selectedFolder.getName(), files, selectedType);
  files.sort(function (a, b) {
    return a.name.localeCompare(b.name, undefined, {
      numeric: true,
      sensitivity: 'base'
    });
  });
  const result = {
    folderId: selectedFolder.getId(),
    folderName: selectedFolder.getName(),
    files: files
  };
  try {
    cache.put(cacheKey, JSON.stringify(result), CONFIG.SEARCH_CACHE_TTL_SECONDS);
  } catch (error) {
    Logger.log('Không lưu được cache danh sách file: ' + error.message);
  }
  return result;
}

function collectDrawingFileOptions_(folder, path, files, catalogType) {
  const fileIterator = folder.getFiles();
  while (fileIterator.hasNext()) {
    const file = fileIterator.next();
    if (!isRoutingSupportedFile_(file.getName(), file.getMimeType(), catalogType)) continue;
    files.push({
      id: file.getId(),
      name: file.getName(),
      path: path + '/' + file.getName()
    });
  }
  const folderIterator = folder.getFolders();
  while (folderIterator.hasNext()) {
    const child = folderIterator.next();
    if (child.getName() === CONFIG.OLDER_FOLDER_NAME) continue;
    collectDrawingFileOptions_(child, path + '/' + child.getName(), files, catalogType);
  }
}

function listIndexedExcelFiles(folderId, fileId, catalogType) {
  requireDrawingAccess_('editor');
  assertIndexIsNotBuilding_();
  const selectedType = normalizeCatalogType_(catalogType);
  const requestedFolderId = String(folderId || '').trim();
  const requestedFileId = String(fileId || '').trim();
  if (requestedFolderId) {
    const root = DriveApp.getFolderById(getDriveFolderId_());
    let found = false;
    if (requestedFolderId === CONFIG.ROUTING_OTHER_FOLDER_ID) {
      getRoutingOtherFolder_();
      found = true;
    } else {
      const folders = root.getFolders();
      while (folders.hasNext()) {
        if (folders.next().getId() === requestedFolderId) {
          found = true;
          break;
        }
      }
    }
    if (!found) {
      throw new Error('Thư mục đã chọn không còn trong Drive hiện tại. Hãy tải lại trang.');
    }
  }

  const activeRows = readIndexRows_(
    getCatalogIndexSheet_(ensureDatabaseSpreadsheet_(), selectedType)
  );
  const filesById = Object.create(null);
  activeRows.forEach(function (row) {
    const fileId = String(row[0] || '');
    const rowIsSupported = isExcelDrawingFile_(row[1], '') ||
      (selectedType === 'v2' && isPdfDrawingFile_(row[1], ''));
    if (!fileId || (requestedFileId && fileId !== requestedFileId) ||
      (requestedFolderId && String(row[12] || '') !== requestedFolderId) ||
      filesById[fileId] || !rowIsSupported) return;
    const file = DriveApp.getFileById(fileId);
    const isPdf = selectedType === 'v2' &&
      isPdfDrawingFile_(file.getName(), file.getMimeType());
    if (!isPdf && !isExcelDrawingFile_(file.getName(), file.getMimeType())) return;
    filesById[fileId] = {
      fileId: fileId,
      fileName: file.getName(),
      fileType: isPdf ? 'pdf' : 'excel',
      folderId: String(row[12] || ''),
      folderName: String(row[13] || '')
    };
  });
  const files = Object.keys(filesById).map(function (fileId) {
    return filesById[fileId];
  }).sort(function (a, b) {
    return a.fileName.localeCompare(b.fileName, undefined, {
      numeric: true,
      sensitivity: 'base'
    });
  });
  return {
    folderId: requestedFolderId,
    folderName: requestedFolderId
      ? DriveApp.getFolderById(requestedFolderId).getName()
      : '',
    files: files
  };
}

function getIndexedExcelFile(fileId, catalogType) {
  requireDrawingAccess_('editor');
  const requestedFileId = String(fileId || '').trim();
  if (!requestedFileId) throw new Error('Thiếu ID file cần đọc lại.');
  assertIndexIsNotBuilding_();
  const selectedType = normalizeCatalogType_(catalogType);
  const activeSheet = getCatalogIndexSheet_(
    ensureDatabaseSpreadsheet_(),
    selectedType
  );
  const lastRow = activeSheet.getLastRow();
  const indexedFileIds = lastRow > 1
    ? activeSheet.getRange(2, 1, lastRow - 1, 1).getDisplayValues()
    : [];
  if (!indexedFileIds.some(function (row) {
    return String(row[0] || '') === requestedFileId;
  })) {
    throw new Error('File không còn trong chỉ mục hiện hành; không đọc lại để tránh tạo dữ liệu mồ côi.');
  }
  const file = DriveApp.getFileById(requestedFileId);
  const isPdf = selectedType === 'v2' &&
    isPdfDrawingFile_(file.getName(), file.getMimeType());
  if (!isPdf && !isExcelDrawingFile_(file.getName(), file.getMimeType())) {
    throw new Error('File hiện tại không phải định dạng được hỗ trợ: ' + file.getName());
  }
  const bytes = file.getBlob().getBytes();
  if (bytes.length > CONFIG.MAX_UPLOAD_BYTES) {
    throw new Error('File "' + file.getName() + '" vượt giới hạn gửi Local API 35 MB.');
  }
  return {
    fileName: file.getName(),
    mimeType: file.getMimeType(),
    fileType: isPdf ? 'pdf' : 'excel',
    url: file.getUrl(),
    updatedAt: file.getLastUpdated().toISOString(),
    base64: Utilities.base64Encode(bytes)
  };
}

function refreshIndexedDrawingData(fileId, routingData, catalogType) {
  requireDrawingAccess_('editor');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Hệ thống đang cập nhật dữ liệu khác. Hãy thử lại sau.');
  }
  try {
    assertIndexIsNotBuilding_();
    const selectedType = normalizeCatalogType_(catalogType);
    if (!routingData || !Array.isArray(routingData.productCodes) ||
      !Array.isArray(routingData.rows) || !routingData.rows.length) {
      throw new Error('Local API không trả dữ liệu bản vẽ hợp lệ để thay thế.');
    }
    const requestedFileId = String(fileId || '').trim();
    const file = DriveApp.getFileById(requestedFileId);
    const isPdf = selectedType === 'v2' &&
      isPdfDrawingFile_(file.getName(), file.getMimeType());
    if (!isPdf && !isExcelDrawingFile_(file.getName(), file.getMimeType())) {
      throw new Error('File không còn là định dạng được hỗ trợ: ' + file.getName());
    }
    if (selectedType === 'cfcpcList') {
      validateCfcpcListRoutingData_(routingData);
      routingData.revision = normalizeBrowserRoutingRevision_(routingData.revision);
    }
    routingData.rows.forEach(function (row, index) {
      const validWidth = selectedType === 'cfcpcList'
        ? Array.isArray(row) &&
        row.length === CONFIG.DATA_HEADERS.length - 2 + CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT
        : isPdf
          ? Array.isArray(row) && row.length >= 22 && row.length <= 29
          : Array.isArray(row) && (row.length === 20 || row.length === 22);
      if (!validWidth) {
        throw new Error(
          'Dòng dữ liệu Local API thứ ' + (index + 1) +
          (selectedType === 'cfcpcList'
            ? ' phải có 83 cột, gồm metadata và vùng B:BJ.'
            : isPdf
              ? ' của PDF phải có từ 22 đến 29 cột dữ liệu bảng.'
              : ' phải có 20 hoặc 22 cột.')
        );
      }
    });
    if (isPdf) {
      routingData.rows = routingData.rows.map(function (row) {
        const padded = row.slice();
        while (padded.length < 29) padded.push('');
        padded[6] = cleanPdfDisplayValue_(padded[6]);
        padded[9] = cleanPdfQuantityValue_(padded[9]);
        return padded;
      });
    }
    routingData.productCodes.forEach(function (code, index) {
      if (!isFullProductCode_(normalizeCode_(code))) {
        throw new Error('Product Code Local API thứ ' + (index + 1) + ' không hợp lệ.');
      }
    });

    const database = ensureDatabaseSpreadsheet_();
    const activeSheet = getCatalogIndexSheet_(database, selectedType);
    if (selectedType === 'cfcpcList') {
      ensureCatalogDataHeaders_(activeSheet, selectedType, routingData.rawHeaders);
      ensureCatalogDataHeaders_(
        getOlderDataSheet_(selectedType),
        selectedType,
        routingData.rawHeaders
      );
    } else if (selectedType === 'v2' && isPdf) {
      ensureCatalogDataHeaders_(activeSheet, 'v2');
      ensureCatalogDataHeaders_(getOlderDataSheet_('v2'), 'v2');
    }
    const activeRows = readIndexRows_(activeSheet);
    const previousRows = activeRows.filter(function (row) {
      return String(row[0] || '') === requestedFileId;
    });
    if (!previousRows.length) {
      throw new Error('File không còn trong chỉ mục hiện hành; dữ liệu chưa bị thay đổi.');
    }
    const folderIds = Object.create(null);
    previousRows.forEach(function (row) {
      if (row[12]) folderIds[String(row[12])] = true;
    });
    if (Object.keys(folderIds).length !== 1) {
      throw new Error('Không xác định được duy nhất thư mục hiện hành của file trong chỉ mục.');
    }
    const folderId = Object.keys(folderIds)[0];
    const folderName = previousRows[0][13] || DriveApp.getFolderById(folderId).getName();
    const updatedAt = previousRows[0][14] || new Date().toISOString();
    const version = previousRows[0][15] || 'V1';
    const mapping = loadProductFolderMapping_();
    const destinationFolders = buildRoutingFolderIndex_(
      DriveApp.getFolderById(getDriveFolderId_())
    );
    const resolution = Object.keys(mapping.prefix).length
      ? resolveUniqueRoutingDestinationFolder_(
        routingData.productCodes,
        mapping,
        destinationFolders
      )
      : { ok: true, partial: false, matchedCodes: routingData.productCodes, unmappedEntries: [] };
    const effectiveData = resolution.matchedCodes && resolution.matchedCodes.length && resolution.partial
      ? filterRoutingDataByMatchedCodes_(routingData, resolution.matchedCodes, selectedType)
      : routingData;
    const dataWidth = getIndexDataWidth_(activeSheet);
    const refreshedRows = effectiveData.rows.map(function (row) {
      const normalized = row.slice(0, 14).concat(
        [updatedAt, version],
        row.slice(14)
      );
      normalized[0] = requestedFileId;
      normalized[1] = file.getName();
      normalized[11] = selectedType === 'cfcpcList'
        ? file.getUrl() + '#range=B' + normalized[3] + ':BJ' + normalized[3]
        : normalized[11];
      normalized[12] = folderId;
      normalized[13] = folderName;
      return normalizeIndexRow_(normalized, dataWidth);
    });
    const retainedRows = activeRows.filter(function (row) {
      return String(row[0] || '') !== requestedFileId;
    });

    let indexCommitted = false;
    try {
      indexCommitted = true;
      replaceIndexRowsIncrementally_(
        activeSheet,
        activeRows,
        retainedRows,
        refreshedRows
      );
      markIndexDataChanged_();
      syncDrawingRoutingNotes_(
        database,
        selectedType,
        { id: requestedFileId, name: file.getName(), url: file.getUrl() },
        resolution.unmappedEntries || [],
        folderName,
        resolution.matchedCodes && resolution.matchedCodes.length
          ? 'Đã phân loại phần mã hợp lệ'
          : 'Chưa có trên EXT!C:D · Giữ trong thư mục hiện hành',
        new Date().toISOString()
      );
    } catch (error) {
      if (indexCommitted) {
        try {
          replaceIndexRows_(activeSheet, activeRows);
        } catch (rollbackError) {
          throw new Error(
            (error.message || String(error)) +
            ' | Không khôi phục được chỉ mục sau lỗi cập nhật: ' +
            rollbackError.message
          );
        }
      }
      throw error;
    }
    const materialRows = refreshedRows.filter(function (row) {
      return Boolean(
        cleanPdfNoValue_(row[24]) ||
        String(row[25] || '').trim() ||
        String(row[27] || '').trim()
      );
    }).length;
    return {
      ok: true,
      fileName: file.getName(),
      rows: refreshedRows.length,
      materialRows: materialRows,
      version: version
    };
  } finally {
    lock.releaseLock();
  }
}

function startDrawingRouting(routingType) {
  requireDrawingAccess_('editor');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('Có tác vụ Drive khác đang chạy. Hãy thử lại sau.');
  try {
    const selectedRoutingType = String(routingType || 'buzai').trim();
    if (!Object.prototype.hasOwnProperty.call(
      CONFIG.ROUTING_SOURCE_FOLDER_IDS,
      selectedRoutingType
    ) || !Object.prototype.hasOwnProperty.call(
      CONFIG.ROUTING_MANIFEST_SHEET_NAMES,
      selectedRoutingType
    )) {
      throw new Error('Loại phân loại không hợp lệ.');
    }
    const sourceFolderId = CONFIG.ROUTING_SOURCE_FOLDER_IDS[selectedRoutingType];
    const manifestName = CONFIG.ROUTING_MANIFEST_SHEET_NAMES[selectedRoutingType];

    const properties = PropertiesService.getScriptProperties();
    if (properties.getProperty('BUILD_STATE')) {
      throw new Error('Đang quét chỉ mục. Hãy đợi quét xong rồi phân loại file nguồn.');
    }
    const currentState = properties.getProperty(CONFIG.ROUTING_STATE_KEY);
    if (currentState && JSON.parse(currentState).status === 'running') {
      Logger.log(
        'Tạo lượt phân loại mới theo EXT!C:D hiện tại; chỉ quét các file còn trong thư mục nguồn.'
      );
    }

    const source = DriveApp.getFolderById(sourceFolderId);
    const destination = DriveApp.getFolderById(CONFIG.MIGRATION_TARGET_FOLDER_ID);
    if (source.getId() === destination.getId() || folderHasAncestor_(destination, source.getId())) {
      throw new Error('Thư mục nguồn và đích không hợp lệ hoặc thư mục đích nằm trong nguồn.');
    }

    const mapping = loadProductFolderMapping_();
    if (!Object.keys(mapping.prefix).length) {
      throw new Error('Không tìm thấy mapping hợp lệ trong EXT!C:D.');
    }
    const files = [];
    collectRoutingFiles_(source, source.getName(), files);
    files.sort(function (a, b) {
      return b.updatedAt - a.updatedAt;
    });
    if (!files.length) {
      throw new Error(
        'Thư mục nguồn "' + source.getName() + '" hiện không còn file để phân loại. ' +
        'Các file đã chuyển trước đó không cần phân loại lại. Muốn đọc dữ liệu trong Drive mới, ' +
        'hãy dùng nút Quét lại Drive (biểu tượng mũi tên vòng tròn).'
      );
    }

    const database = ensureDatabaseSpreadsheet_();
    ensureCatalogStorageSheets_(database);
    removeLegacyOperationalSheets_(database);
    const manifest = getOrCreateOperationalSheet_(
      database,
      manifestName,
      8
    );
    manifest.clearContents();
    manifest.getRange(1, 1, 1, CONFIG.ROUTING_MANIFEST_HEADERS.length)
      .setValues([CONFIG.ROUTING_MANIFEST_HEADERS]);
    manifest.setFrozenRows(1);
    const v2CanonicalSelection = selectedRoutingType === 'v2'
      ? selectCanonicalV2RoutingFiles_(files)
      : null;
    const manifestRows = files.map(function (file) {
      const supported = isRoutingSupportedFile_(
        file.name,
        file.mimeType,
        selectedRoutingType
      );
      const isCopy = isGoogleDriveCopyFileName_(file.name);
      if (selectedRoutingType === 'v2') {
        if (!supported) {
          return [
            file.id,
            file.name,
            file.path,
            file.mimeType,
            'Bỏ qua',
            '',
            '',
            'Định dạng không được hỗ trợ; giữ nguyên file.'
          ];
        }
        const selection = v2CanonicalSelection.byFileId[file.id];
        if (!selection || !selection.selected) {
          return [
            file.id,
            file.name,
            file.path,
            file.mimeType,
            selection && selection.status ? selection.status : 'Bỏ qua',
            '',
            '',
            selection && selection.reason
              ? selection.reason
              : 'Không xác định được mã bản vẽ hợp lệ để phân loại.'
          ];
        }
        return [
          file.id,
          file.name,
          file.path,
          file.mimeType,
          'Đang chờ',
          '',
          '',
          ''
        ];
      }
      return [
        file.id,
        file.name,
        file.path,
        file.mimeType,
        supported && !isCopy ? 'Đang chờ' : 'Bỏ qua',
        '',
        '',
        isCopy
          ? 'File sao chép Copy of; không lập chỉ mục và không chuyển vào Older.'
          : (supported
            ? ''
            : 'Định dạng không được hỗ trợ; giữ nguyên file.')
      ];
    });
    writeRowsInBatches_(manifest, manifestRows, 2, 8);

    const state = {
      status: 'running',
      buildVersion: CONFIG.WEBAPP_BUILD_VERSION,
      routingType: selectedRoutingType,
      sourceFolderId: source.getId(),
      sourceFolderName: source.getName(),
      sheetId: manifest.getSheetId(),
      manifestName: manifestName,
      manifestUrl: database.getUrl() + '#gid=' + manifest.getSheetId(),
      nextRow: 2,
      lastRow: manifestRows.length + 1,
      processed: 0,
      moved: 0,
      skipped: manifestRows.filter(function (row) { return row[4] === 'Bỏ qua'; }).length,
      trashedDuplicates: manifestRows.filter(function (row) {
        return row[4] === 'Đã xóa bản trùng';
      }).length,
      errors: 0,
      currentFileId: '',
      currentFileName: '',
      currentFileStartedAt: '',
      currentFileAttempts: 0,
      maxFileAttempts: CONFIG.ROUTING_MAX_FILE_ATTEMPTS,
      lastProgressAt: new Date().toISOString(),
      startedAt: new Date().toISOString()
    };
    properties.setProperty(CONFIG.ROUTING_STATE_KEY, JSON.stringify(state));
    removeLegacyOperationalSheets_(database);
    recordDrawingRoutingStatus_(state);
    properties.deleteProperty(CONFIG.ROUTING_WATCHDOG_KEY);
    try {
      scheduleDrawingRouting_();
    } catch (error) {
      state.status = 'failed';
      state.message = 'Không tạo được trigger tiếp tục phân loại: ' + error.message;
      state.failedAt = new Date().toISOString();
      properties.deleteProperty(CONFIG.ROUTING_STATE_KEY);
      recordDrawingRoutingStatus_(state);
      throw error;
    }
  } finally {
    lock.releaseLock();
  }

  return getDrawingRoutingStatus();
}

function continueDrawingRouting(preparedFileId, preparedRoutingData) {
  requireDrawingAccess_('editor');
  return runDrawingRoutingStep_(preparedFileId, preparedRoutingData);
}

function runScheduledDrawingRoutingTrigger() {
  return runDrawingRoutingStep_(undefined, undefined);
}

function runDrawingRoutingStep_(preparedFileId, preparedRoutingData) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    scheduleDrawingRouting_();
    return getDrawingRoutingStatus();
  }
  try {
    const properties = PropertiesService.getScriptProperties();
    const serialized = properties.getProperty(CONFIG.ROUTING_STATE_KEY);
    if (!serialized) {
      removeDrawingRoutingTriggers_();
      return getDrawingRoutingStatus();
    }

    const state = JSON.parse(serialized);
    if (state.status !== 'running') {
      removeDrawingRoutingTriggers_();
      return getDrawingRoutingStatus();
    }

    removeDrawingRoutingTriggers_();
    const database = ensureDatabaseSpreadsheet_();
    const manifest = getSheetById_(database, state.sheetId);
    if (!manifest) throw new Error('Không tìm thấy sheet manifest phân loại bản vẽ.');
    if (state.phase === 'browser_read' &&
      String(preparedFileId || '') !== String(state.currentFileId || '')) {
      removeDrawingRoutingTriggers_();
      return state;
    }
    if (state.nextRow <= state.lastRow &&
      String(preparedFileId || '') !== String(state.currentFileId || '')) {
      const nextEntry = manifest.getRange(state.nextRow, 1, 1, 8)
        .getDisplayValues()[0];
      if (nextEntry[4] === 'Đang chờ' &&
        isBrowserRoutingFile_(
          nextEntry[1], nextEntry[3], state.routingType
        )) {
        state.currentFileId = nextEntry[0];
        state.currentFileName = nextEntry[1];
        state.currentFileAttempts = 1;
        state.currentFileStartedAt = new Date().toISOString();
        state.phase = 'browser_read';
        removeDrawingRoutingTriggers_();
        persistDrawingRoutingProgress_(properties, state);
        return state;
      }
    }

    const mapping = loadProductFolderMapping_();
    const destinationRoot = DriveApp.getFolderById(CONFIG.MIGRATION_TARGET_FOLDER_ID);
    const destinationFolders = buildRoutingFolderIndex_(destinationRoot);
    const routingIndexState = {
      catalogType: state.routingType || 'buzai',
      sheet: getCatalogIndexSheet_(
        database,
        state.routingType || 'buzai'
      ),
      activeRows: null,
      versionRows: null,
      revisionByFileId: Object.create(null),
      archivedRevisionCache: Object.create(null)
    };
    routingIndexState.activeRows = readIndexRows_(routingIndexState.sheet);
    routingIndexState.versionRows = routingIndexState.activeRows.concat(
      readIndexRows_(getOlderDataSheet_(routingIndexState.catalogType))
    );
    const batchEnd = Math.min(state.lastRow, state.nextRow + CONFIG.ROUTING_BATCH_SIZE - 1);
    const rows = manifest.getRange(state.nextRow, 1, batchEnd - state.nextRow + 1, 8)
      .getDisplayValues();
    const started = Date.now();

    for (let i = 0; i < rows.length; i += 1) {
      if (Date.now() - started >= CONFIG.ROUTING_CHUNK_MILLIS) break;
      const row = rows[i];
      const status = row[4];
      if (status !== 'Đang chờ') {
        state.processed += 1;
        state.nextRow += 1;
        persistDrawingRoutingProgress_(properties, state);
        continue;
      }

      if (state.routingType !== 'v2' && isGoogleDriveCopyFileName_(row[1])) {
        row[4] = 'Bỏ qua';
        row[7] = 'File sao chép Copy of; không lập chỉ mục và không chuyển vào Older.';
        state.skipped += 1;
        manifest.getRange(state.nextRow, 5, 1, 4)
          .setValues([[row[4], row[5], row[6], row[7]]]);
        state.processed += 1;
        state.nextRow += 1;
        clearCurrentRoutingFile_(state);
        persistDrawingRoutingProgress_(properties, state);
        continue;
      }

      if (state.currentFileId === row[0]) {
        state.currentFileAttempts = Number(state.currentFileAttempts || 0) + 1;
      } else {
        state.currentFileId = row[0];
        state.currentFileName = row[1];
        state.currentFileAttempts = 1;
        state.currentFileStartedAt = new Date().toISOString();
      }
      state.lastProgressAt = new Date().toISOString();
      persistDrawingRoutingProgress_(properties, state);

      if (state.currentFileAttempts > CONFIG.ROUTING_MAX_FILE_ATTEMPTS) {
        row[4] = 'Lỗi';
        row[7] = 'Đã thử đọc file ' + CONFIG.ROUTING_MAX_FILE_ATTEMPTS +
          ' lần nhưng mỗi lần đều bị dừng giữa chừng. Kiểm tra Apps Script > Executions và file này.';
        state.errors += 1;
        manifest.getRange(state.nextRow, 5, 1, 4)
          .setValues([[row[4], row[5], row[6], row[7]]]);
        state.processed += 1;
        state.nextRow += 1;
        clearCurrentRoutingFile_(state);
        persistDrawingRoutingProgress_(properties, state);
        continue;
      }

      if (isBrowserRoutingFile_(row[1], row[3], state.routingType) &&
        String(preparedFileId || '') !== String(row[0])) {
        state.phase = 'browser_read';
        state.currentFileId = row[0];
        state.currentFileName = row[1];
        state.currentFileStartedAt = new Date().toISOString();
        persistDrawingRoutingProgress_(properties, state);
        removeDrawingRoutingTriggers_();
        return getDrawingRoutingStatus();
      }

      let routingData = null;
      try {
        routingData = String(preparedFileId || '') === String(row[0])
          ? preparedRoutingData
          : readDrawingRoutingData_(
            row[0],
            row[1],
            state.sourceFolderId || CONFIG.ROUTING_SOURCE_FOLDER_ID
          );
        if (!routingData) {
          throw new Error('Không có dữ liệu đọc bản vẽ được cung cấp.');
        }
        routingIndexState.revisionByFileId[row[0]] = routingData.revision;
        const productCodes = routingData.productCodes;
        const resolution = resolveUniqueRoutingDestinationFolder_(
          productCodes,
          mapping,
          destinationFolders
        );

        row[5] = productCodes.join(', ');
        if (!resolution.ok) {
          row[4] = 'Bỏ qua';
          row[7] = !productCodes.length && routingData.extractDiagnostic
            ? 'Không trích xuất được Product Code từ file (' +
            routingData.extractDiagnostic + '); giữ nguyên.'
            : resolution.reason;
          state.skipped += 1;
          let sourceFileUrl = '';
          try {
            sourceFileUrl = DriveApp.getFileById(row[0]).getUrl();
          } catch (urlError) {
            sourceFileUrl = '';
          }
          syncDrawingRoutingNotes_(
            database,
            routingIndexState.catalogType,
            { id: row[0], name: row[1], url: sourceFileUrl },
            resolution.unmappedEntries || [],
            'Chưa phân loại (giữ tại nguồn)',
            'Chưa có trên EXT!C:D · Giữ tại nguồn',
            new Date().toISOString()
          );
          if (resolution.unmappedEntries && resolution.unmappedEntries.length) {
            state.notedCodes = (state.notedCodes || 0) + resolution.unmappedEntries.length;
          }
        } else {
          const target = resolution.target;
          row[6] = target.getName();
          const file = DriveApp.getFileById(row[0]);
          const alreadyInTarget = fileHasParent_(file, target.getId());
          const effectiveRoutingData = resolution.partial
            ? filterRoutingDataByMatchedCodes_(
              routingData,
              resolution.matchedCodes,
              routingIndexState.catalogType
            )
            : routingData;
          const result = processIncomingDrawingVersion_(
            file,
            target,
            routingIndexState,
            effectiveRoutingData
          );
          syncDrawingRoutingNotes_(
            database,
            routingIndexState.catalogType,
            { id: row[0], name: row[1], url: file.getUrl() },
            resolution.unmappedEntries || [],
            target.getName(),
            'Đã phân loại phần mã hợp lệ',
            new Date().toISOString()
          );
          if (resolution.unmappedEntries && resolution.unmappedEntries.length) {
            state.notedCodes = (state.notedCodes || 0) + resolution.unmappedEntries.length;
          }
          let trashedDuplicate = false;
          let trashDetail = '';
          if (state.routingType === 'v2' &&
            result && result.duplicateOfExisting && !alreadyInTarget) {
            const trashResult = trashDriveFileSafely_(row[0]);
            trashedDuplicate = trashResult.trashed;
            if (trashedDuplicate) {
              state.trashedDuplicates = (state.trashedDuplicates || 0) + 1;
            } else if (trashResult.error) {
              trashDetail = ' (Chưa xóa được file trùng ở nguồn: ' + trashResult.error + ')';
            }
          }
          const resultMessage = (resolution.isOtherFolder || resolution.partial)
            ? resolution.reason + ' ' + result.message
            : result.message;
          if (result.unchanged) {
            row[4] = trashedDuplicate
              ? 'Đã xóa bản trùng'
              : (result.skipped ? 'Bỏ qua' : 'Đã đúng folder');
            row[7] = trashedDuplicate
              ? resultMessage + ' Đã chuyển bản trùng ở nguồn V2 vào Thùng rác.'
              : resultMessage + trashDetail;
            if (!trashedDuplicate) state.skipped += 1;
          } else {
            if (!alreadyInTarget && !result.skipped) state.moved += 1;
            row[4] = result.backfilled
              ? (trashedDuplicate ? 'Đã bổ sung chỉ mục · Xóa bản trùng' : 'Đã bổ sung chỉ mục')
              : result.archived
                ? 'Đã chuyển · cập nhật version'
                : (alreadyInTarget || result.skipped
                  ? 'Đã lập chỉ mục'
                  : (resolution.isOtherFolder ? 'Đã chuyển (' + target.getName() + ')' : 'Đã chuyển'));
            row[7] = trashedDuplicate
              ? resultMessage + ' Đã chuyển bản trùng ở nguồn V2 vào Thùng rác.'
              : resultMessage + trashDetail;
            state.updated = (state.updated || 0) + 1;
            state.lastUpdatedName = result.backfilled ? row[1] : file.getName();
            state.lastVersion = result.version;
            if (result.archived) state.archived = (state.archived || 0) + 1;
          }
        }
      } catch (error) {
        row[4] = 'Lỗi';
        row[7] = error && error.message ? error.message : String(error);
        Logger.log(
          'Lỗi phân loại file ' + row[1] + ' (' + row[0] + '): ' +
          (error && error.stack ? error.stack : row[7])
        );
        if (/rollback.*(thất bại|chưa hoàn chỉnh)/i.test(row[7])) {
          throw error;
        }
        state.errors += 1;
      } finally {
        if (routingData && routingData.temporaryId) {
          trashTemporaryConversion_(routingData.temporaryId);
        }
      }
      manifest.getRange(state.nextRow, 5, 1, 4)
        .setValues([[row[4], row[5], row[6], row[7]]]);
      state.processed += 1;
      state.nextRow += 1;
      clearCurrentRoutingFile_(state);
      persistDrawingRoutingProgress_(properties, state);
    }

    if (state.nextRow <= state.lastRow) {
      const nextEntry = manifest.getRange(state.nextRow, 1, 1, 8)
        .getDisplayValues()[0];
      if (nextEntry[4] === 'Đang chờ' &&
        isBrowserRoutingFile_(
          nextEntry[1], nextEntry[3], state.routingType
        )) {
        state.currentFileId = nextEntry[0];
        state.currentFileName = nextEntry[1];
        state.currentFileAttempts = 1;
        state.currentFileStartedAt = new Date().toISOString();
        state.phase = 'browser_read';
        persistDrawingRoutingProgress_(properties, state);
        return state;
      }
    }

    if (state.nextRow > state.lastRow) {
      state.buildVersion = CONFIG.WEBAPP_BUILD_VERSION;
      state.status = state.errors ? 'completed_with_errors' : 'completed';
      state.completedAt = new Date().toISOString();
      removeDrawingRoutingTriggers_();
      properties.deleteProperty(CONFIG.ROUTING_STATE_KEY);
      properties.deleteProperty(CONFIG.ROUTING_WATCHDOG_KEY);
    } else {
      scheduleDrawingRouting_();
      persistDrawingRoutingProgress_(properties, state);
    }
    recordDrawingRoutingStatus_(state);
    return state;
  } catch (error) {
    Logger.log('Lỗi continueDrawingRouting: ' + (error.stack || error.message || error));
    try {
      PropertiesService.getScriptProperties().deleteProperty(CONFIG.ROUTING_STATE_KEY);
      PropertiesService.getScriptProperties()
        .deleteProperty(CONFIG.ROUTING_WATCHDOG_KEY);
      removeDrawingRoutingTriggers_();
    } catch (cleanupError) {
      Logger.log('Không thể dọn trigger/state phân loại: ' + cleanupError.message);
    }
    recordDrawingRoutingStatus_({
      status: 'failed',
      message: error.message,
      failedAt: new Date().toISOString()
    });
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function getBrowserDrawingRoutingTask() {
  requireDrawingAccess_('editor');
  const properties = PropertiesService.getScriptProperties();
  const serialized = properties.getProperty(CONFIG.ROUTING_STATE_KEY);
  if (!serialized) return null;
  const state = JSON.parse(serialized);
  if (state.status !== 'running' || state.phase !== 'browser_read') return null;

  const database = ensureDatabaseSpreadsheet_();
  const manifest = getSheetById_(database, state.sheetId);
  if (!manifest || state.nextRow > state.lastRow) {
    throw new Error('Không tìm thấy file đang chờ đọc trong manifest phân loại.');
  }
  const entry = manifest.getRange(state.nextRow, 1, 1, 8).getDisplayValues()[0];
  if (!entry[0] || entry[0] !== state.currentFileId ||
    !isBrowserRoutingFile_(entry[1], entry[3], state.routingType)) {
    throw new Error('Trạng thái file đang chờ phân loại không hợp lệ.');
  }
  const file = DriveApp.getFileById(entry[0]);
  const isPdf = isPdfDrawingFile_(file.getName(), file.getMimeType());
  return {
    fileId: entry[0],
    fileName: entry[1],
    mimeType: entry[3],
    url: file.getUrl(),
    updatedAt: file.getLastUpdated().toISOString(),
    catalogType: state.routingType || 'buzai',
    fileType: isPdf ? 'pdf' : 'excel'
  };
}

function getBrowserDrawingRoutingFile(fileId) {
  requireDrawingAccess_('editor');
  const properties = PropertiesService.getScriptProperties();
  const serialized = properties.getProperty(CONFIG.ROUTING_STATE_KEY);
  if (!serialized) throw new Error('Không có lượt phân loại đang chờ file.');
  const state = JSON.parse(serialized);
  if (state.status !== 'running' || state.phase !== 'browser_read' ||
    String(state.currentFileId || '') !== String(fileId || '')) {
    throw new Error('File này không còn là file đang chờ phân loại.');
  }

  const file = DriveApp.getFileById(String(fileId));
  if (!isBrowserRoutingFile_(
    file.getName(), file.getMimeType(), state.routingType
  )) {
    throw new Error('File đang chờ không thuộc định dạng được hỗ trợ.');
  }
  const bytes = file.getBlob().getBytes();
  const maxBytes = 35 * 1024 * 1024;
  if (bytes.length > maxBytes) {
    throw new Error('File vượt quá giới hạn gửi Local API 35 MB.');
  }
  return {
    fileName: file.getName(),
    mimeType: file.getMimeType(),
    updatedAt: file.getLastUpdated().toISOString(),
    base64: Utilities.base64Encode(bytes)
  };
}

function validateCfcpcListRoutingData_(routingData) {
  if (!routingData || !Array.isArray(routingData.rawHeaders) ||
    routingData.rawHeaders.length !== CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT ||
    !Array.isArray(routingData.rows) || !routingData.rows.length) {
    throw new Error('Dữ liệu CFCPCList cần có 61 tiêu đề và ít nhất một dòng trong B:BJ.');
  }
  if (!Array.isArray(routingData.productCodes) || !routingData.productCodes.length) {
    throw new Error('Không tìm thấy Product Code hợp lệ trong dữ liệu CFCPCList.');
  }
  routingData.rows.forEach(function (row, index) {
    if (!Array.isArray(row) ||
      row.length !== CONFIG.DATA_HEADERS.length - 2 + CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT) {
      throw new Error(
        'Dòng CFCPCList thứ ' + (index + 1) +
        ' phải có 83 cột trước khi bổ sung ngày/version và lưu đủ vùng B:BJ.'
      );
    }
  });
  routingData.productCodes.forEach(function (code, index) {
    if (!isFullProductCode_(normalizeCode_(code))) {
      throw new Error('Product Code CFCPCList thứ ' + (index + 1) + ' không hợp lệ.');
    }
  });
}

/**
 * Validates and normalizes browser-extracted routing payload shared by V2/CFCPCList/Buzai.
 */
function validateAndNormalizeSubmittedRoutingData_(routingData, catalogType, isPdf) {
  if (!routingData || !Array.isArray(routingData.productCodes) ||
    !Array.isArray(routingData.rows)) {
    throw new Error('Dữ liệu đọc bản vẽ không trả productCodes/rows hợp lệ.');
  }
  const isCfcpcList = catalogType === 'cfcpcList';
  if (isPdf && typeof routingData.pdfOcrText !== 'string') {
    throw new Error('Dữ liệu OCR PDF không hợp lệ.');
  }
  if (isPdf && routingData.productCodes.length && !routingData.rows.length) {
    throw new Error('PDF có Product Code nhưng không có dòng dữ liệu để lập chỉ mục.');
  }
  if (isCfcpcList) validateCfcpcListRoutingData_(routingData);
  routingData.rows.forEach(function (row, index) {
    const validWidth = isCfcpcList
      ? Array.isArray(row) &&
      row.length === CONFIG.DATA_HEADERS.length - 2 + CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT
      : isPdf
        ? Array.isArray(row) && row.length >= 22 && row.length <= 29
        : Array.isArray(row) && (row.length === 20 || row.length === 22);
    if (!validWidth) {
      throw new Error(
        'Dòng dữ liệu thứ ' + (index + 1) +
        (isCfcpcList
          ? ' phải có 83 cột, gồm metadata và vùng dữ liệu B:BJ.'
          : isPdf
            ? ' của PDF phải có từ 22 đến 29 cột dữ liệu bảng.'
            : ' phải có 20 hoặc 22 cột (14 trường, 6 Product Color, Product Code Color và Material No).')
      );
    }
  });
  routingData.rows = routingData.rows.map(function (row) {
    const normalized = row.slice();
    while (normalized.length < (isCfcpcList
      ? CONFIG.DATA_HEADERS.length - 2 + CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT
      : isPdf ? 29 : 22)) normalized.push('');
    if (isPdf) {
      normalized[6] = cleanPdfDisplayValue_(normalized[6]);
      normalized[9] = cleanPdfQuantityValue_(normalized[9]);
    }
    return normalized;
  });
  routingData.productCodes.forEach(function (code, index) {
    if (!isFullProductCode_(normalizeCode_(code))) {
      throw new Error('Product Code thứ ' + (index + 1) + ' không hợp lệ.');
    }
  });
  routingData.revision = normalizeBrowserRoutingRevision_(routingData.revision);
  return routingData;
}

function submitBrowserDrawingRoutingData(fileId, routingData) {
  requireDrawingAccess_('editor');
  const properties = PropertiesService.getScriptProperties();
  const serialized = properties.getProperty(CONFIG.ROUTING_STATE_KEY);
  if (!serialized) throw new Error('Không có lượt phân loại đang chờ dữ liệu.');
  const state = JSON.parse(serialized);
  if (state.status !== 'running' || state.phase !== 'browser_read' ||
    String(state.currentFileId || '') !== String(fileId || '')) {
    throw new Error('File này không còn là file đang chờ phân loại.');
  }
  const isPdf = state.routingType === 'v2' &&
    isPdfDrawingFile_(state.currentFileName, '');
  validateAndNormalizeSubmittedRoutingData_(routingData, state.routingType, isPdf);
  return continueDrawingRouting(String(fileId), routingData);
}

function normalizeBrowserRoutingRevision_(revision) {
  const versionValue = revision && typeof revision === 'object'
    ? revision.version
    : revision;
  return {
    revision: String(revision && revision.revision || '').trim().toUpperCase(),
    date: String(revision && revision.date || '').trim(),
    version: /^V\d+$/i.test(String(versionValue || ''))
      ? String(versionValue).toUpperCase()
      : 'V1',
    revisions: revision && Array.isArray(revision.revisions)
      ? revision.revisions
      : []
  };
}

function getDrawingRoutingStatus() {
  requireDrawingAccess_('viewer');
  const properties = PropertiesService.getScriptProperties();
  const value = properties.getProperty(CONFIG.ROUTING_STATUS_KEY);
  const serializedState = properties.getProperty(CONFIG.ROUTING_STATE_KEY);
  if (serializedState) {
    const state = JSON.parse(serializedState);
    const lastProgress = new Date(state.lastProgressAt || state.startedAt || 0).getTime();
    const lastWatchdog = Number(properties.getProperty(CONFIG.ROUTING_WATCHDOG_KEY) || 0);
    if (state.status === 'running' && state.phase !== 'browser_read' && lastProgress &&
      Date.now() - lastProgress > CONFIG.ROUTING_STALE_AFTER_MILLIS &&
      Date.now() - lastWatchdog > 60 * 1000) {
      scheduleDrawingRouting_();
      properties.setProperty(CONFIG.ROUTING_WATCHDOG_KEY, String(Date.now()));
    }
    return state;
  }
  return value ? JSON.parse(value) : { status: 'not_started' };
}

function persistDrawingRoutingProgress_(properties, state) {
  state.lastProgressAt = new Date().toISOString();
  properties.setProperty(CONFIG.ROUTING_STATE_KEY, JSON.stringify(state));
  recordDrawingRoutingStatus_(state);
}

function clearCurrentRoutingFile_(state) {
  state.currentFileId = '';
  state.currentFileName = '';
  state.currentFileStartedAt = '';
  state.currentFileAttempts = 0;
  state.phase = '';
}

function loadProductFolderMapping_() {
  const spreadsheet = SpreadsheetApp.openById(CONFIG.ROUTING_MAP_SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(CONFIG.ROUTING_MAP_SHEET_NAME);
  if (!sheet) throw new Error('Không tìm thấy tab EXT trong sheet mapping.');
  const lastRow = sheet.getLastRow();
  if (!lastRow) return Object.create(null);

  const values = sheet.getRange(1, 3, lastRow, 2).getDisplayValues();
  const mapping = {
    exact: Object.create(null),
    prefix: Object.create(null)
  };
  values.forEach(function (row) {
    const code = normalizeCode_(row[0]);
    const folderName = String(row[1] || '').trim();
    if (code.length < 6 || !folderName) return;
    const prefix = code.slice(0, 6);
    addProductFolderMapping_(mapping.exact, code, folderName);
    addProductFolderMapping_(mapping.prefix, prefix, folderName);
  });
  return mapping;
}

function addProductFolderMapping_(mapping, code, folderName) {
  if (!mapping[code]) mapping[code] = [];
  if (mapping[code].indexOf(folderName) === -1) mapping[code].push(folderName);
}

function getProductFolderMapping_(productCode, mapping) {
  const code = normalizeCode_(productCode);
  const override = CONFIG.ROUTING_PRODUCT_FOLDER_OVERRIDES[code];
  if (override) return { folderNames: [override], matchType: 'override' };
  const exact = mapping.exact[code];
  if (exact && exact.length) return { folderNames: exact, matchType: 'exact' };
  const prefix = mapping.prefix[code.slice(0, 6)];
  if (prefix && prefix.length) return { folderNames: prefix, matchType: 'prefix' };
  return null;
}

function collectRoutingFiles_(folder, path, files) {
  const iterator = folder.getFiles();
  while (iterator.hasNext()) {
    const file = iterator.next();
    files.push({
      id: file.getId(),
      name: file.getName(),
      mimeType: file.getMimeType(),
      path: path,
      updatedAt: file.getLastUpdated().getTime()
    });
  }
  const folders = folder.getFolders();
  while (folders.hasNext()) {
    const child = folders.next();
    collectRoutingFiles_(child, path + '/' + child.getName(), files);
  }
}

function readDrawingRoutingData_(fileId, fileName, sourceFolderId) {
  const startedAt = Date.now();
  const file = DriveApp.getFileById(fileId);
  if (!isSupportedDrawingFile_(fileName, file.getMimeType())) {
    throw new Error('Định dạng không hỗ trợ để đọc Product Code: ' + file.getMimeType());
  }
  const source = openDrawingSpreadsheet_(file);
  const openedAt = Date.now();
  try {
    const spreadsheet = source.spreadsheet;
    const parents = getFileParents_(file);
    const sourceFolder = parents.length
      ? parents[0]
      : DriveApp.getFolderById(sourceFolderId || CONFIG.ROUTING_SOURCE_FOLDER_ID);
    const parsed = extractDrawingRoutingData_(spreadsheet, {
      id: file.getId(),
      name: file.getName(),
      url: file.getUrl(),
      folderId: sourceFolder.getId(),
      folderName: sourceFolder.getName()
    });
    const extractedAt = Date.now();
    const revision = getDrawingRevisionInfo_(spreadsheet.getSheets()[0]);
    cacheDrawingRevisionInfo_(file, revision);
    Logger.log(
      'Thời gian đọc bản vẽ "' + fileName + '": mở/chuyển đổi=' +
      (openedAt - startedAt) + 'ms, trích xuất=' +
      (extractedAt - openedAt) + 'ms, tổng=' +
      (extractedAt - startedAt) + 'ms, số dòng=' + parsed.rows.length
    );
    return {
      productCodes: parsed.productCodes,
      rows: parsed.rows,
      spreadsheet: spreadsheet,
      temporaryId: source.temporaryId,
      revision: revision
    };
  } catch (error) {
    if (source.temporaryId) trashTemporaryConversion_(source.temporaryId);
    throw error;
  }
}

function extractDrawingRoutingData_(spreadsheet, source) {
  const productCodes = Object.create(null);
  const rows = [];
  spreadsheet.getSheets().forEach(function (sheet) {
    const sheetData = extractSheetRoutingData_(sheet, source);
    sheetData.productCodes.forEach(function (code) {
      productCodes[code] = true;
    });
    sheetData.rows.forEach(function (row) {
      rows.push(row);
    });
  });
  return {
    productCodes: Object.keys(productCodes),
    rows: rows
  };
}

function extractSheetRoutingData_(sheet, source) {
  const records = [];
  const codes = Object.create(null);
  const rowCount = sheet.getLastRow();
  const colCount = sheet.getLastColumn();
  if (!rowCount || !colCount) return { rows: records, productCodes: [] };

  const range = sheet.getRange(1, 1, rowCount, colCount);
  const values = range.getDisplayValues();
  const richTextValues = range.getRichTextValues();
  const mergedValues = buildMergedValueMap_(range, values);
  const mergedRanges = range.getMergedRanges();
  const productColorColumns = findProductColorColumns_(values, mergedRanges);
  const productColorCache = Object.create(null);
  const descriptionCache = Object.create(null);
  const pairs = findQuantityDesignPairs_(values);
  if (!pairs.length) {
    if (containsProductCodeMarkers_(values) || containsQuantityDesignMarkers_(values)) {
      throw new Error(
        'Sheet "' + sheet.getName() +
        '" có Product Code hoặc tiêu đề Quantity / Design Value nhưng không nhận diện được cấu trúc dữ liệu.'
      );
    }
    return { rows: records, productCodes: [] };
  }

  const pairsByColumns = Object.create(null);
  pairs.forEach(function (pair) {
    const key = pair.quantityColumn + ':' + pair.designColumn;
    if (!pairsByColumns[key]) pairsByColumns[key] = [];
    pairsByColumns[key].push(pair);
  });

  Object.keys(pairsByColumns).forEach(function (key) {
    const columnPairs = pairsByColumns[key];
    let previousCodes = [];
    let previousPrefixes = [];
    columnPairs.forEach(function (pair, index) {
      const startRow = index ? columnPairs[index - 1].headerRow + 1 : 0;
      pair.startRow = startRow;
      pair.endRow = index + 1 < columnPairs.length
        ? columnPairs[index + 1].headerRow
        : rowCount;

      const pairCodes = findFullProductCodes_(
        values, mergedValues, pair.headerRow, startRow
      );
      const foundPrefixes = Object.create(null);
      pairCodes.forEach(function (code) {
        foundPrefixes[code.slice(0, 6)] = true;
      });
      if (pairCodes.length) previousCodes = pairCodes;
      pairCodes.concat(previousCodes).forEach(function (code) {
        codes[code] = true;
      });

      pair.prefixes = Object.keys(foundPrefixes);
      if (pair.prefixes.length) previousPrefixes = pair.prefixes;
      else if (previousPrefixes.length) pair.prefixes = previousPrefixes;
    });
  });

  pairs.forEach(function (pair) {
    if (!pair.prefixes.length && hasValuesBelowHeader_(values, pair, pair.endRow)) {
      throw new Error('Có dữ liệu Quantity / Design value nhưng không tìm thấy Product code ở cột tương ứng.');
    }
  });

  pairs.forEach(function (pair) {
    for (let row = pair.headerRow + 1; row < pair.endRow; row += 1) {
      if (!pair.prefixes.length) continue;
      const quantity = values[row][pair.quantityColumn - 1] || '';
      const designValue = values[row][pair.designColumn - 1] || '';
      if (!quantity && !designValue) continue;

      const profileNo = getEffectiveValue_(row, 6, values, mergedValues).trim();
      const drawingNo = getEffectiveValue_(row, 7, values, mergedValues).trim();
      const itemNo = getEffectiveValue_(row, 1, values, mergedValues).trim();
      const itemName = nearbyDescription_(
        row, values, mergedValues, rowCount, descriptionCache
      );
      const productColors = readProductColorValues_(
        row, values, mergedValues, richTextValues, rowCount,
        productColorColumns, productColorCache
      );
      const sourceUrl = source.url + '#gid=' + sheet.getSheetId() + '&range=' +
        columnLetter_(pair.quantityColumn) + (row + 1);
      pair.prefixes.forEach(function (code) {
        records.push([
          source.id, source.name, sheet.getName(), String(row + 1), code,
          itemNo, itemName, profileNo, drawingNo, quantity, designValue, sourceUrl,
          source.folderId, source.folderName
        ].concat(productColors));
      });
    }
  });
  return { rows: records, productCodes: Object.keys(codes) };
}

function buildRoutingFolderIndex_(root) {
  const index = {
    direct: Object.create(null),
    all: Object.create(null)
  };
  const folders = root.getFolders();
  while (folders.hasNext()) {
    const folder = folders.next();
    addRoutingFolder_(index.direct, folder.getName(), folder);
    collectRoutingFolderNames_(folder, index.all);
  }
  return index;
}

function collectRoutingFolderNames_(folder, index) {
  addRoutingFolder_(index, folder.getName(), folder);
  const children = folder.getFolders();
  while (children.hasNext()) collectRoutingFolderNames_(children.next(), index);
}

function addRoutingFolder_(index, name, folder) {
  if (!index[name]) index[name] = [];
  index[name].push(folder);
}

function resolveRoutingFolder_(index, name) {
  if (name === 'CB' || name === 'CH') {
    const combined = index.direct['CB,CH'] || [];
    if (combined.length === 1) return combined[0];
    if (combined.length > 1) {
      throw new Error('Có nhiều folder cấp gốc cùng tên "CB,CH".');
    }
  }
  const direct = index.direct[name] || [];
  if (direct.length === 1) return direct[0];
  if (direct.length > 1) {
    throw new Error('Có nhiều folder cấp gốc cùng tên "' + name + '".');
  }
  const matches = index.all[name] || [];
  if (matches.length === 1) return matches[0];
  if (matches.length > 1) {
    throw new Error('Tên folder đích "' + name + '" bị trùng trong cây thư mục.');
  }
  return null;
}

/**
 * Returns the configured Drive folder for multi-destination ("Other") drawings.
 */
function getRoutingOtherFolder_() {
  const folderId = String(CONFIG.ROUTING_OTHER_FOLDER_ID || '').trim();
  if (!folderId) {
    throw new Error('Chưa cấu hình ID thư mục Other.');
  }
  try {
    return DriveApp.getFolderById(folderId);
  } catch (error) {
    throw new Error(
      'Không truy cập được thư mục Other (' + folderId + '): ' +
      (error && error.message ? error.message : error)
    );
  }
}

/**
 * Checks whether a target Drive folder is inside the main root or is the Other folder.
 */
function isAllowedDrawingFolder_(folder, rootId) {
  if (!folder) return false;
  if (folder.getId() === CONFIG.ROUTING_OTHER_FOLDER_ID) return true;
  return folderIsWithinRoot_(folder, rootId);
}

/**
 * Maps extracted product codes through EXT!C:D to destination Drive folder(s).
 * Supports partial matches (classifying matched codes while logging missing codes
 * to the Note sheet) and multi-destination routing to the configured "Other" folder.
 */
function resolveUniqueRoutingDestinationFolder_(productCodes, mapping, destinationFolders) {
  const codes = Array.isArray(productCodes) ? productCodes : [];
  const destinations = Object.create(null);
  const matchedCodes = [];
  const unmappedEntries = [];
  const unmapped = [];
  codes.forEach(function (productCode) {
    const mappingEntry = getProductFolderMapping_(productCode, mapping);
    if (!mappingEntry) {
      unmapped.push(productCode);
      unmappedEntries.push({
        code: productCode,
        detail: productCode,
        reason: 'Chưa có trên EXT!C:D'
      });
      return;
    }
    const matchingFolders = [];
    const entryErrors = [];
    mappingEntry.folderNames.forEach(function (folderName) {
      let folder;
      try {
        folder = resolveRoutingFolder_(destinationFolders, folderName);
      } catch (error) {
        entryErrors.push(error.message);
        return;
      }
      if (!folder) {
        entryErrors.push('không có folder "' + folderName + '"');
        return;
      }
      matchingFolders.push(folder);
    });
    if (entryErrors.length) {
      const errorText = entryErrors.join('; ');
      unmapped.push(productCode + ' (' + errorText + ')');
      unmappedEntries.push({
        code: productCode,
        detail: productCode + ' (' + errorText + ')',
        reason: errorText
      });
      return;
    }
    const uniqueFolderIds = Object.create(null);
    matchingFolders.forEach(function (folder) {
      uniqueFolderIds[folder.getId()] = folder;
    });
    const resolvedIds = Object.keys(uniqueFolderIds);
    if (resolvedIds.length > 1) {
      const conflictReason = 'mapping ' + mappingEntry.matchType +
        ' xung đột: ' + matchingFolders.map(function (folder) {
          return folder.getName();
        }).join(' / ');
      unmapped.push(productCode + ' (' + conflictReason + ')');
      unmappedEntries.push({
        code: productCode,
        detail: productCode + ' (' + conflictReason + ')',
        reason: conflictReason
      });
    } else if (resolvedIds.length === 1) {
      matchedCodes.push(productCode);
      destinations[resolvedIds[0]] = uniqueFolderIds[resolvedIds[0]];
    }
  });
  const destinationIds = Object.keys(destinations);
  if (!codes.length) {
    return {
      ok: false,
      partial: false,
      target: null,
      isOtherFolder: false,
      matchedCodes: [],
      unmappedCodes: [],
      unmappedEntries: [],
      reason: 'Không trích xuất được Product Code từ file; giữ nguyên.'
    };
  }
  const unmappedCodes = unmappedEntries.map(function (entry) { return entry.code; });
  if (!matchedCodes.length || !destinationIds.length) {
    return {
      ok: false,
      partial: false,
      target: null,
      isOtherFolder: false,
      matchedCodes: [],
      unmappedCodes: unmappedCodes,
      unmappedEntries: unmappedEntries,
      reason: 'Product Code chưa ánh xạ rõ ràng hoặc folder đích không tồn tại: ' +
        unmapped.join(', ')
    };
  }
  const hasPartialUnmapped = unmappedEntries.length > 0;
  if (destinationIds.length !== 1) {
    const destinationNames = destinationIds.map(function (id) {
      return destinations[id].getName();
    });
    const otherFolder = getRoutingOtherFolder_();
    const otherMessage = hasPartialUnmapped
      ? 'Có ' + unmappedEntries.length + ' mã chưa cập nhật EXT!C:D (' +
      unmappedCodes.join(', ') + ', đã ghi tab Note); các mã hợp lệ thuộc nhiều folder đích (' +
      destinationNames.join(', ') + '), chuyển vào "' + otherFolder.getName() + '".'
      : 'Product Code thuộc nhiều folder đích khác nhau (' +
      destinationNames.join(', ') + '); chuyển vào "' + otherFolder.getName() + '".';
    return {
      ok: true,
      partial: hasPartialUnmapped,
      target: otherFolder,
      isOtherFolder: true,
      conflictedFolders: destinationNames,
      matchedCodes: matchedCodes,
      unmappedCodes: unmappedCodes,
      unmappedEntries: unmappedEntries,
      reason: otherMessage
    };
  }
  const singleTarget = destinations[destinationIds[0]];
  return {
    ok: true,
    partial: hasPartialUnmapped,
    target: singleTarget,
    isOtherFolder: false,
    matchedCodes: matchedCodes,
    unmappedCodes: unmappedCodes,
    unmappedEntries: unmappedEntries,
    reason: hasPartialUnmapped
      ? 'Đã phân loại vào "' + singleTarget.getName() + '" theo ' + matchedCodes.length +
      ' mã tìm thấy trong EXT!C:D; ' + unmappedEntries.length + ' mã chưa cập nhật (' +
      unmappedCodes.join(', ') + ') đã ghi tab Note.'
      : ''
  };
}

/**
 * Filters parsed drawing rows so only rows matching resolved master EXT!C:D codes
 * are written into the catalog index sheet when a drawing contains mixed codes.
 */
function filterRoutingDataByMatchedCodes_(routingData, matchedCodes, catalogType) {
  if (!routingData || !Array.isArray(routingData.rows)) return routingData;
  const matchedList = Array.isArray(matchedCodes) ? matchedCodes : [];
  if (!matchedList.length) return routingData;

  const matchedFull = Object.create(null);
  const matchedPrefixes = Object.create(null);
  const matchedColorsByPrefix = Object.create(null);
  matchedList.forEach(function (code) {
    const normalized = normalizeCode_(code);
    if (!normalized) return;
    const prefix = normalized.slice(0, 6);
    const suffix = normalizeProductCodeColor_(normalized.slice(6));
    matchedPrefixes[prefix] = true;
    matchedFull[prefix + suffix] = true;
    if (!matchedColorsByPrefix[prefix]) matchedColorsByPrefix[prefix] = Object.create(null);
    matchedColorsByPrefix[prefix][suffix] = true;
  });

  const sharedPrefixWithUnmapped = Object.create(null);
  (routingData.productCodes || []).forEach(function (code) {
    const normalized = normalizeCode_(code);
    if (!normalized) return;
    const prefix = normalized.slice(0, 6);
    const suffix = normalizeProductCodeColor_(normalized.slice(6));
    if (matchedPrefixes[prefix] && !matchedFull[prefix + suffix]) {
      sharedPrefixWithUnmapped[prefix] = true;
    }
  });

  const filteredRows = [];
  routingData.rows.forEach(function (row) {
    if (!Array.isArray(row)) return;
    const rowPrefix = normalizeCode_(row[4]).slice(0, 6);
    if (!rowPrefix || !matchedPrefixes[rowPrefix]) return;
    if (!sharedPrefixWithUnmapped[rowPrefix] || (catalogType !== 'cfcpcList' && row.length <= 20)) {
      filteredRows.push(row);
      return;
    }
    const rawColorCell = String(row[20] || '').trim();
    if (!rawColorCell) {
      if (matchedColorsByPrefix[rowPrefix] && matchedColorsByPrefix[rowPrefix]['']) {
        filteredRows.push(row);
      }
      return;
    }
    const lines = rawColorCell.split(/\r?\n/).filter(Boolean);
    const keptLines = lines.filter(function (line) {
      const normalizedColor = normalizeProductCodeColor_(line);
      return Boolean(matchedFull[rowPrefix + normalizedColor]);
    });
    if (!keptLines.length) return;
    const updatedRow = row.slice();
    updatedRow[20] = keptLines.join('\n');
    filteredRows.push(updatedRow);
  });

  if (!filteredRows.length) {
    return Object.assign({}, routingData, { productCodes: matchedList.slice() });
  }
  return Object.assign({}, routingData, {
    productCodes: matchedList.slice(),
    rows: filteredRows
  });
}

function getNoteCatalogLabel_(catalogType) {
  const labels = {
    buzai: 'Buzai',
    cfcpcList: 'CFCPCList',
    v2: 'V2'
  };
  return labels[normalizeCatalogType_(catalogType)] || 'Buzai';
}

function normalizeNoteCatalogKey_(value) {
  const normalized = String(value || '').trim().toLowerCase();
  if (normalized === 'buzai') return 'buzai';
  if (normalized === 'cfcpclist') return 'cfcpcList';
  if (normalized === 'v2') return 'v2';
  if (normalized === 'all') return 'all';
  return '';
}

/**
 * Ensures the Note sheet exists in _Drawing Search Index with expected headers.
 */
function ensureRoutingNoteSheet_(database) {
  const sheet = getOrCreateOperationalSheet_(
    database,
    CONFIG.NOTE_SHEET_NAME,
    CONFIG.NOTE_HEADERS.length
  );
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, CONFIG.NOTE_HEADERS.length).setValues([CONFIG.NOTE_HEADERS]);
  } else {
    const headers = sheet.getRange(1, 1, 1, CONFIG.NOTE_HEADERS.length).getDisplayValues()[0];
    if (headers.join('|') !== CONFIG.NOTE_HEADERS.join('|')) {
      if (!headers.some(Boolean)) {
        sheet.getRange(1, 1, 1, CONFIG.NOTE_HEADERS.length).setValues([CONFIG.NOTE_HEADERS]);
      } else {
        throw new Error(
          'Tiêu đề tab "' + CONFIG.NOTE_SHEET_NAME +
          '" không khớp schema Note. Không ghi đè để bảo vệ dữ liệu.'
        );
      }
    }
  }
  sheet.setFrozenRows(1);
  return sheet;
}

function readRoutingNoteRows_(sheet) {
  if (!sheet || sheet.getLastRow() < 2) return [];
  return sheet.getRange(2, 1, sheet.getLastRow() - 1, CONFIG.NOTE_HEADERS.length)
    .getDisplayValues()
    .map(function (row) {
      const normalized = row.slice(0, CONFIG.NOTE_HEADERS.length);
      while (normalized.length < CONFIG.NOTE_HEADERS.length) normalized.push('');
      return normalized;
    });
}

/**
 * Replaces unmapped Product Code notes for a single (catalogType, fileId) pair.
 * Passing an empty unmappedEntries list removes any stale Note rows for that file.
 */
function syncDrawingRoutingNotes_(
  database,
  catalogType,
  fileInfo,
  unmappedEntries,
  targetFolderName,
  statusText,
  updatedAt
) {
  const selectedType = normalizeCatalogType_(catalogType);
  const fileId = String(fileInfo && fileInfo.id || '').trim();
  if (!fileId) return;
  const noteSheet = ensureRoutingNoteSheet_(database || ensureDatabaseSpreadsheet_());
  const existingRows = readRoutingNoteRows_(noteSheet);
  const hasExistingForFile = existingRows.some(function (row) {
    return normalizeNoteCatalogKey_(row[0]) === selectedType &&
      String(row[1] || '').trim() === fileId;
  });
  const entries = Array.isArray(unmappedEntries) ? unmappedEntries : [];
  if (!entries.length && !hasExistingForFile) return;

  const retained = existingRows.filter(function (row) {
    return !(normalizeNoteCatalogKey_(row[0]) === selectedType &&
      String(row[1] || '').trim() === fileId);
  });
  const seenCodes = Object.create(null);
  const newRows = [];
  const label = getNoteCatalogLabel_(selectedType);
  const fileName = String(fileInfo && fileInfo.name || '').trim();
  const sourceUrl = String(fileInfo && fileInfo.url || '').trim();
  const folderLabel = String(targetFolderName || '').trim() || 'Chưa phân loại (giữ tại nguồn)';
  const statusLabel = String(statusText || '').trim();
  const timestamp = String(updatedAt || new Date().toISOString());

  entries.forEach(function (entry) {
    const code = normalizeCode_(entry && entry.code || entry) ||
      String(entry && entry.code || entry || '').trim();
    if (!code || seenCodes[code]) return;
    seenCodes[code] = true;
    newRows.push([
      label,
      fileId,
      fileName,
      code,
      folderLabel,
      statusLabel,
      String(entry && entry.reason || 'Chưa có trên EXT!C:D'),
      sourceUrl,
      timestamp
    ]);
  });

  const finalRows = newRows.concat(retained);
  noteSheet.clearContents();
  noteSheet.getRange(1, 1, 1, CONFIG.NOTE_HEADERS.length)
    .setValues([CONFIG.NOTE_HEADERS]);
  if (finalRows.length) {
    writeRowsInBatches_(noteSheet, finalRows, 2, CONFIG.NOTE_HEADERS.length);
  }
  noteSheet.setFrozenRows(1);
  PropertiesService.getScriptProperties()
    .setProperty('NOTE_DATA_VERSION', String(Date.now()));
}

/**
 * Returns unmapped Product Code notes across Buzai, CFCPCList, and V2 for the Web App Note tab.
 */
function getDrawingRoutingNotes(query) {
  requireDrawingAccess_('viewer');
  const properties = PropertiesService.getScriptProperties();
  const noteVersion = properties.getProperty('NOTE_DATA_VERSION') || '0';
  const cache = CacheService.getScriptCache();
  const cacheKey = 'note_rows_v1_' + noteVersion;
  let rows = null;
  let sheetUrl = '';
  try {
    const cached = cache.get(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      rows = parsed.rows;
      sheetUrl = parsed.sheetUrl || '';
    }
  } catch (error) {
    rows = null;
  }
  if (!rows) {
    const database = ensureDatabaseSpreadsheet_();
    const noteSheet = ensureRoutingNoteSheet_(database);
    rows = readRoutingNoteRows_(noteSheet);
    sheetUrl = database.getUrl() + '#gid=' + noteSheet.getSheetId();
    try {
      const payload = JSON.stringify({ sheetUrl: sheetUrl, rows: rows });
      if (payload.length < 95000) {
        cache.put(cacheKey, payload, CONFIG.SEARCH_CACHE_TTL_SECONDS);
      }
    } catch (error) {
      Logger.log('Không lưu được cache Note: ' + error.message);
    }
  }

  const requestedFilter = normalizeNoteCatalogKey_(query && query.catalogType) || 'all';
  const search = String(query && query.search || '').normalize('NFKC').trim().toLowerCase();
  const counts = { all: 0, buzai: 0, cfcpcList: 0, v2: 0 };
  const items = [];

  rows.forEach(function (row) {
    const catalogType = normalizeNoteCatalogKey_(row[0]) || 'buzai';
    counts.all += 1;
    if (Object.prototype.hasOwnProperty.call(counts, catalogType)) {
      counts[catalogType] += 1;
    }
    if (requestedFilter !== 'all' && catalogType !== requestedFilter) return;
    if (search) {
      const matched = row.some(function (cell) {
        return String(cell || '').normalize('NFKC').toLowerCase().indexOf(search) !== -1;
      });
      if (!matched) return;
    }
    items.push({
      catalogType: catalogType,
      catalogLabel: row[0] || getNoteCatalogLabel_(catalogType),
      fileId: row[1] || '',
      fileName: row[2] || '',
      productCode: row[3] || '',
      folderName: row[4] || '',
      status: row[5] || '',
      detail: row[6] || '',
      sourceUrl: row[7] || '',
      updatedAt: row[8] || ''
    });
  });

  return {
    ok: true,
    catalogType: requestedFilter,
    sheetUrl: sheetUrl,
    counts: counts,
    total: items.length,
    items: items
  };
}

function fileHasParent_(file, folderId) {
  const parents = file.getParents();
  while (parents.hasNext()) {
    if (parents.next().getId() === folderId) return true;
  }
  return false;
}

function recordDrawingRoutingStatus_(status) {
  PropertiesService.getScriptProperties().setProperty(
    CONFIG.ROUTING_STATUS_KEY,
    JSON.stringify(status)
  );
}

function scheduleDrawingRouting_() {
  removeDrawingRoutingTriggers_();
  ScriptApp.newTrigger(CONFIG.ROUTING_HANDLER).timeBased().after(60 * 1000).create();
  PropertiesService.getScriptProperties().setProperty(
    CONFIG.ROUTING_WATCHDOG_KEY,
    String(Date.now())
  );
}

function removeDrawingRoutingTriggers_() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    const fn = trigger.getHandlerFunction();
    if (fn === CONFIG.ROUTING_HANDLER || fn === 'continueDrawingRouting') {
      ScriptApp.deleteTrigger(trigger);
    }
  });
}

function startDriveFolderMigration() {
  requireDrawingAccess_('admin');
  return runDriveFolderMigration_(true);
}

function continueDriveFolderMigration() {
  return runDriveFolderMigration_(false);
}

function runDriveFolderMigration_(startMigration) {
  const lock = LockService.getScriptLock();
  const properties = PropertiesService.getScriptProperties();
  if (!lock.tryLock(10000)) {
    if (properties.getProperty('MIGRATION_ACTIVE')) {
      scheduleDriveFolderMigration_();
    }
    return { ok: false, message: 'Đang có tác vụ Drive khác chạy. Quá trình chuyển sẽ thử lại.' };
  }

  try {
    if (startMigration && !properties.getProperty('MIGRATION_ACTIVE')) {
      const source = DriveApp.getFolderById(CONFIG.DRIVE_FOLDER_ID);
      const target = DriveApp.getFolderById(CONFIG.MIGRATION_TARGET_FOLDER_ID);
      if (source.getId() === target.getId()) {
        throw new Error('Thư mục nguồn và thư mục đích không được trùng nhau.');
      }
      if (folderHasAncestor_(target, source.getId())) {
        throw new Error('Không thể chuyển dữ liệu vào một thư mục con của thư mục nguồn.');
      }
      properties.setProperty('MIGRATION_ACTIVE', '1');
    } else if (!properties.getProperty('MIGRATION_ACTIVE')) {
      removeDriveFolderMigrationTriggers_();
      return { ok: true, complete: true, moved: 0 };
    }

    if (properties.getProperty('BUILD_STATE')) {
      scheduleDriveFolderMigration_();
      return {
        ok: true,
        complete: false,
        waitingForIndex: true,
        message: 'Đang chờ lượt quét chỉ mục hiện tại hoàn tất.'
      };
    }

    const source = DriveApp.getFolderById(CONFIG.DRIVE_FOLDER_ID);
    const target = DriveApp.getFolderById(CONFIG.MIGRATION_TARGET_FOLDER_ID);
    const folderPairs = buildMigrationFolderPairs_(source, target);
    const started = Date.now();
    let movedThisRun = 0;
    let complete = true;
    for (let i = 0; i < folderPairs.length; i += 1) {
      const result = moveFolderFiles_(
        folderPairs[i],
        started + CONFIG.CHUNK_MILLIS
      );
      movedThisRun += result.moved;
      if (!result.complete) {
        complete = false;
        break;
      }
    }

    const totalMoved = Number(properties.getProperty('MIGRATION_MOVED_COUNT') || 0) +
      movedThisRun;
    properties.setProperty('MIGRATION_MOVED_COUNT', String(totalMoved));
    if (!complete) {
      scheduleDriveFolderMigration_();
      return { ok: true, complete: false, moved: totalMoved };
    }

    properties.setProperty('DRIVE_FOLDER_ID_OVERRIDE', target.getId());
    properties.deleteProperty('MIGRATION_ACTIVE');
    properties.deleteProperty('MIGRATION_MOVED_COUNT');
    removeDriveFolderMigrationTriggers_();
    return { ok: true, complete: true, moved: totalMoved };
  } finally {
    lock.releaseLock();
  }
}

function buildMigrationFolderPairs_(sourceRoot, targetRoot) {
  const pairs = [{
    source: sourceRoot,
    target: targetRoot,
    path: sourceRoot.getName()
  }];
  const targetIds = Object.create(null);
  targetIds[targetRoot.getId()] = true;

  for (let i = 0; i < pairs.length; i += 1) {
    const pair = pairs[i];
    const targetChildrenByName = Object.create(null);
    const targetChildren = pair.target.getFolders();
    while (targetChildren.hasNext()) {
      const targetChild = targetChildren.next();
      const nameKey = normalizeFolderName_(targetChild.getName());
      if (!targetChildrenByName[nameKey]) targetChildrenByName[nameKey] = [];
      targetChildrenByName[nameKey].push(targetChild);
    }

    const sourceNames = Object.create(null);
    const sourceChildren = pair.source.getFolders();
    while (sourceChildren.hasNext()) {
      const sourceChild = sourceChildren.next();
      const name = sourceChild.getName();
      const nameKey = normalizeFolderName_(name);
      if (sourceNames[nameKey]) {
        throw new Error('Tên thư mục nguồn bị trùng tại "' + pair.path + '": ' + name);
      }
      sourceNames[nameKey] = true;

      const matches = targetChildrenByName[nameKey] || [];
      if (matches.length !== 1) {
        throw new Error(
          matches.length
            ? 'Có nhiều thư mục đích tên "' + name + '" tại "' + pair.path + '".'
            : 'Thiếu thư mục đích "' + pair.path + '/' + name + '".'
        );
      }
      const targetChild = matches[0];
      if (targetIds[targetChild.getId()]) {
        throw new Error('Cấu trúc thư mục đích bị trùng tại "' + pair.path + '/' + name + '".');
      }
      targetIds[targetChild.getId()] = true;
      pairs.push({
        source: sourceChild,
        target: targetChild,
        path: pair.path + '/' + name
      });
    }
  }
  return pairs;
}

function normalizeFolderName_(name) {
  return String(name || '').trim().toLocaleLowerCase();
}

function moveFolderFiles_(pair, deadline) {
  const files = pair.source.getFiles();
  let moved = 0;
  while (files.hasNext()) {
    if (Date.now() >= deadline) return { moved: moved, complete: false };
    const file = files.next();
    try {
      file.moveTo(pair.target);
    } catch (error) {
      throw new Error(
        'Không chuyển được file "' + file.getName() + '" vào "' +
        pair.path + '": ' + error.message
      );
    }
    moved += 1;
  }
  return { moved: moved, complete: true };
}

function getDriveFolderId_() {
  return PropertiesService.getScriptProperties()
    .getProperty('DRIVE_FOLDER_ID_OVERRIDE') || CONFIG.MIGRATION_TARGET_FOLDER_ID;
}

function folderHasAncestor_(folder, ancestorId) {
  const visited = {};
  const pending = [folder];
  while (pending.length) {
    const current = pending.pop();
    if (visited[current.getId()]) continue;
    visited[current.getId()] = true;
    const parents = current.getParents();
    while (parents.hasNext()) {
      const parent = parents.next();
      if (parent.getId() === ancestorId) return true;
      pending.push(parent);
    }
  }
  return false;
}

function scheduleDriveFolderMigration_() {
  removeDriveFolderMigrationTriggers_();
  ScriptApp.newTrigger(CONFIG.MIGRATION_HANDLER).timeBased().after(60 * 1000).create();
}

function removeDriveFolderMigrationTriggers_() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === CONFIG.MIGRATION_HANDLER) {
      ScriptApp.deleteTrigger(trigger);
    }
  });
}

function startDriveIndexRefresh() {
  requireDrawingAccess_('editor');
  return runStartDriveIndexRefreshInternal_();
}

function runScheduledDriveIndexRefreshTrigger() {
  return runStartDriveIndexRefreshInternal_();
}

function runStartDriveIndexRefreshInternal_() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return { ok: false, message: 'Đang có lượt quét khác chạy. Thử lại sau.' };
  }
  try {
    const properties = PropertiesService.getScriptProperties();
    const routingState = properties.getProperty(CONFIG.ROUTING_STATE_KEY);
    if (routingState) {
      const parsedRoutingState = JSON.parse(routingState);
      if (parsedRoutingState.status === 'running') {
        return {
          ok: false,
          state: 'failed',
          message: 'Đang phân loại file nguồn. Hãy đợi hoàn tất trước khi quét chỉ mục.'
        };
      }
    }
    if (properties.getProperty('MIGRATION_ACTIVE')) {
      scheduleDriveFolderMigration_();
      return {
        ok: false,
        state: 'failed',
        message: 'Đang khôi phục tác vụ chuyển Drive trước khi quét chỉ mục.'
      };
    }
    properties.setProperty('INDEX_STATUS', JSON.stringify({
      state: 'building',
      phase: 'initialize',
      processed: 0,
      total: 0,
      discoveredFiles: 0,
      completedSheets: 0,
      totalSheets: 0,
      records: 0,
      message: 'Đang kết nối Drive và khởi tạo nơi lưu chỉ mục.'
    }));
    const database = ensureDatabaseSpreadsheet_();
    const currentBuild = properties.getProperty('BUILD_STATE');
    if (currentBuild) {
      let state = null;
      try {
        state = JSON.parse(currentBuild);
      } catch (error) {
        Logger.log('Trạng thái quét bị hỏng, sẽ tạo lượt quét mới: ' + error.message);
      }
      if (state && state.skipExistingPolicyVersion ===
        CONFIG.INDEX_SKIP_EXISTING_POLICY_VERSION &&
        hasBuildSheets_(database, state) &&
        !shouldRestartFullRescan_(database, state)) {
        return getIndexStatus();
      }

      properties.deleteProperty('BUILD_STATE');
      removeContinuationTriggers_();
      removeAbandonedBuildSheets_(database);
      recordStatus_({
        state: 'failed',
        message: 'Lượt quét trước bị mất sheet tạm. Đã dọn trạng thái lỗi; đang khởi tạo lượt quét mới.'
      });
    }

    removeContinuationTriggers_();
    removeAbandonedBuildSheets_(database);
    ensureCurrentIndexSheet_();

    const root = DriveApp.getFolderById(getDriveFolderId_());
    const databaseId = database.getId();
    const olderDatabaseId = ensureOlderDatabaseSpreadsheet_().getId();

    const manifest = getOrCreateOperationalSheet_(
      database,
      CONFIG.BUILD_MANIFEST_SHEET_NAME,
      8
    );
    manifest.clearContents();
    manifest.getRange(1, 1, 1, 8).setValues([[
      'File ID', 'File Name', 'MIME Type', 'URL', 'Folder ID', 'Folder Name',
      'Ngày cập nhật', 'Version'
    ]]);

    const staging = getOrCreateOperationalSheet_(
      database,
      CONFIG.STAGING_INDEX_SHEET_NAME,
      CONFIG.DATA_HEADERS.length
    );
    staging.clearContents();
    staging.getRange(1, 1, 1, CONFIG.DATA_HEADERS.length).setValues([CONFIG.DATA_HEADERS]);
    const sheetProgress = getOrCreateOperationalSheet_(
      database,
      CONFIG.BUILD_PROGRESS_SHEET_NAME,
      8
    );
    sheetProgress.clearContents();
    sheetProgress.getRange(1, 1, 1, 8).setValues([[
      'File ID', 'Sheet ID', 'File Name', 'Sheet Name', 'Folder ID',
      'Folder Name', 'Status', 'Records'
    ]]);
    const folderQueue = getOrCreateOperationalSheet_(
      database,
      CONFIG.BUILD_FOLDER_QUEUE_SHEET_NAME,
      9
    );
    folderQueue.clearContents();
    folderQueue.getRange(1, 1, 1, 9).setValues([[
      'Folder ID', 'Folder Name', 'Category ID', 'Category Name',
      'Page Token', 'Status', 'Candidate Start Row',
      'Manifest Start Row', 'Manifest Rows'
    ]]);
    folderQueue.getRange(2, 1, 1, 9).setValues([[
      root.getId(), root.getName(), root.getId(), root.getName(), '', 'PENDING', 2, 0, 0
    ]]);
    if (CONFIG.ROUTING_OTHER_FOLDER_ID) {
      try {
        const otherFolder = getRoutingOtherFolder_();
        if (!folderIsWithinRoot_(otherFolder, root.getId())) {
          folderQueue.getRange(3, 1, 1, 9).setValues([[
            otherFolder.getId(), otherFolder.getName(),
            otherFolder.getId(), otherFolder.getName(),
            '', 'PENDING', 2, 0, 0
          ]]);
        }
      } catch (otherError) {
        Logger.log('Không thêm được thư mục Other vào hàng đợi quét Drive: ' + otherError.message);
      }
    }
    const candidates = getOrCreateOperationalSheet_(
      database,
      CONFIG.BUILD_CANDIDATES_SHEET_NAME,
      8
    );
    candidates.clearContents();
    candidates.getRange(1, 1, 1, 8).setValues([[
      'File ID', 'File Name', 'MIME Type', 'URL',
      'Folder ID', 'Folder Name', 'Updated At', 'Parent ID'
    ]]);
    const state = {
      stageId: staging.getSheetId(),
      manifestId: manifest.getSheetId(),
      sheetProgressId: sheetProgress.getSheetId(),
      folderQueueId: folderQueue.getSheetId(),
      candidatesId: candidates.getSheetId(),
      databaseId: databaseId,
      olderDatabaseId: olderDatabaseId,
      rootFolderId: root.getId(),
      forceFullRescan: !hasPopulatedActiveIndex_(database),
      skipExistingPolicyVersion: CONFIG.INDEX_SKIP_EXISTING_POLICY_VERSION,
      phase: 'discover',
      queueRow: 2,
      candidateStartRow: 2,
      discoveryComplete: false,
      manifestRow: 2,
      manifestLastRow: 1,
      readLimitRow: 1,
      processed: 0,
      records: 0,
      completedSheets: 0,
      totalSheets: 0,
      currentFileId: '',
      currentFileVersion: 'V1',
      currentFileSheetIndex: 0,
      currentFileRecordCount: 0,
      currentSheetStartRow: 0,
      currentSheetPreviousRecords: 0,
      retrySheetKey: '',
      retryCount: 0,
      currentSheetName: '',
      lastCompletedSheetName: '',
      unsupported: 0,
      errors: 0,
      errorMessages: [],
      warnings: 0,
      warningMessages: [],
      currentFileName: '',
      currentFileStartedAt: '',
      startedAt: new Date().toISOString()
    };
    properties.setProperty('BUILD_STATE', JSON.stringify(state));
    properties.setProperty('INDEX_STATUS', JSON.stringify({
      state: 'building',
      phase: 'discover',
      processed: 0,
      total: 0,
      completedSheets: 0,
      totalSheets: 0,
      records: 0,
      message: 'Đang liệt kê file Drive theo từng thư mục.'
    }));
    scheduleContinuation_();
    return processBuildChunk_(database, state, CONFIG.INITIAL_CHUNK_MILLIS);
  } catch (error) {
    const properties = PropertiesService.getScriptProperties();
    properties.deleteProperty('BUILD_STATE');
    removeContinuationTriggers_();
    try {
      removeAbandonedBuildSheets_(ensureDatabaseSpreadsheet_());
    } catch (cleanupError) {
      Logger.log('Không dọn được sheet tạm sau lỗi khởi tạo quét: ' + cleanupError.message);
    }
    recordStatus_({ state: 'failed', message: error.message });
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function continueDriveIndexRefresh() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    scheduleContinuation_();
    return;
  }
  try {
    const properties = PropertiesService.getScriptProperties();
    const serialized = properties.getProperty('BUILD_STATE');
    if (!serialized) {
      removeContinuationTriggers_();
      return;
    }
    const state = JSON.parse(serialized);
    const database = ensureDatabaseSpreadsheet_();
    if (state.skipExistingPolicyVersion !==
      CONFIG.INDEX_SKIP_EXISTING_POLICY_VERSION) {
      properties.deleteProperty('BUILD_STATE');
      removeContinuationTriggers_();
      removeAbandonedBuildSheets_(database);
      ScriptApp.newTrigger('runScheduledDriveIndexRefreshTrigger').timeBased().after(60 * 1000).create();
      const activeSheet = getActiveIndexSheet_(database);
      recordStatus_({
        state: 'building',
        phase: 'initialize',
        processed: 0,
        total: 0,
        discoveredFiles: 0,
        records: Math.max(0, activeSheet ? activeSheet.getLastRow() - 1 : 0),
        message: 'Đã dừng lượt quét cũ. Đang khởi tạo lại để bỏ qua file đã có dữ liệu trong chỉ mục.'
      });
      return;
    }
    if (shouldRestartFullRescan_(database, state)) {
      properties.deleteProperty('BUILD_STATE');
      removeContinuationTriggers_();
      removeAbandonedBuildSheets_(database);
      ScriptApp.newTrigger('runScheduledDriveIndexRefreshTrigger').timeBased().after(60 * 1000).create();
      const activeSheet = getActiveIndexSheet_(database);
      recordStatus_({
        state: 'building',
        phase: 'initialize',
        processed: 0,
        total: 0,
        discoveredFiles: 0,
        records: Math.max(0, activeSheet.getLastRow() - 1),
        message: 'Đã dừng lượt đọc lại toàn bộ để giữ dữ liệu hiện có. Đang khởi tạo lượt chỉ quét các bản vẽ chưa có trong chỉ mục.'
      });
      return;
    }
    if (!hasBuildSheets_(database, state)) {
      throw new Error(
        'Sheet tạm của lượt quét không còn tồn tại. Hãy bấm Quét lại Drive để tạo lượt mới.'
      );
    }
    scheduleContinuation_();
    processBuildChunk_(database, state);
  } catch (error) {
    const properties = PropertiesService.getScriptProperties();
    properties.deleteProperty('BUILD_STATE');
    removeContinuationTriggers_();
    try {
      removeAbandonedBuildSheets_(ensureDatabaseSpreadsheet_());
    } catch (cleanupError) {
      Logger.log('Không dọn được sheet tạm sau lỗi quét: ' + cleanupError.message);
    }
    recordStatus_({ state: 'failed', message: error.message });
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function discoverNextDriveFolder_(folderQueue, candidates, manifest, state) {
  const queueLastRow = folderQueue.getLastRow();
  if (state.queueRow > queueLastRow) return { complete: true, rowsAdded: 0 };

  const queueEntry = folderQueue.getRange(state.queueRow, 1, 1, 9).getDisplayValues()[0];
  if (queueEntry[5] === 'DONE') {
    state.queueRow += 1;
    return {
      complete: state.queueRow > folderQueue.getLastRow(),
      rowsAdded: 0
    };
  }
  if (queueEntry[5] === 'FINALIZING') {
    const rowsAdded = finalizeDiscoveredFolder_(
      folderQueue, candidates, manifest, state, queueEntry
    );
    state.queueRow += 1;
    state.discoveredFolderName = queueEntry[1];
    state.discoveredFiles = manifest.getLastRow() - 1;
    return {
      complete: state.queueRow > folderQueue.getLastRow(),
      rowsAdded: rowsAdded
    };
  }

  const folderId = queueEntry[0];
  const folderName = queueEntry[1];
  const categoryId = queueEntry[2];
  const categoryName = queueEntry[3];
  const candidateStartRow = Number(queueEntry[6]) || 2;
  const queryFolderId = folderId.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const options = {
    q: "'" + queryFolderId + "' in parents and trashed = false",
    pageSize: 1000,
    fields: 'nextPageToken,files(id,name,mimeType,webViewLink,modifiedTime)',
    supportsAllDrives: true,
    includeItemsFromAllDrives: true
  };
  if (queueEntry[4]) options.pageToken = queueEntry[4];
  const response = Drive.Files.list(options);
  const files = response.files || [];
  const candidateRows = [];
  const childRows = [];
  const queuedFolderIds = Object.create(null);
  folderQueue.getRange(2, 1, Math.max(1, folderQueue.getLastRow() - 1), 1)
    .getDisplayValues()
    .forEach(function (row) {
      if (row[0]) queuedFolderIds[row[0]] = true;
    });

  files.forEach(function (file) {
    if (file.mimeType === 'application/vnd.google-apps.folder') {
      if (file.name === CONFIG.OLDER_FOLDER_NAME || queuedFolderIds[file.id]) return;
      const isRootChild = folderId === state.rootFolderId;
      childRows.push([
        file.id,
        file.name,
        isRootChild ? file.id : categoryId,
        isRootChild ? file.name : categoryName,
        '',
        'PENDING',
        2,
        0,
        0
      ]);
      queuedFolderIds[file.id] = true;
      return;
    }

    if (file.id === state.databaseId || file.id === state.olderDatabaseId ||
      file.name.indexOf('__drawing_import__') === 0 ||
      file.name === CONFIG.DATABASE_NAME ||
      file.name === CONFIG.OLDER_DATABASE_NAME) return;
    candidateRows.push([
      file.id,
      file.name,
      file.mimeType,
      file.webViewLink || 'https://drive.google.com/open?id=' + encodeURIComponent(file.id),
      categoryId,
      categoryName,
      file.modifiedTime || '',
      folderId
    ]);
  });

  if (candidateRows.length) {
    writeRowsInBatches_(
      candidates, candidateRows, candidates.getLastRow() + 1, 8
    );
  }
  if (childRows.length) {
    writeRowsInBatches_(folderQueue, childRows, folderQueue.getLastRow() + 1, 9);
  }

  const nextPageToken = response.nextPageToken || '';
  let rowsAdded = 0;
  if (nextPageToken) {
    folderQueue.getRange(state.queueRow, 5, 1, 5).setValues([[
      nextPageToken, 'PENDING', candidateStartRow, 0, 0
    ]]);
  } else {
    folderQueue.getRange(state.queueRow, 5, 1, 5).setValues([[
      '', 'PENDING', candidateStartRow, 0, 0
    ]]);
    SpreadsheetApp.flush();
    const updatedEntry = folderQueue.getRange(state.queueRow, 1, 1, 9).getDisplayValues()[0];
    rowsAdded = finalizeDiscoveredFolder_(
      folderQueue, candidates, manifest, state, updatedEntry
    );
    state.queueRow += 1;
  }

  state.discoveredFolderName = folderName;
  state.discoveredFiles = manifest.getLastRow() - 1;
  return {
    complete: state.queueRow > folderQueue.getLastRow(),
    rowsAdded: rowsAdded
  };
}

function finalizeDiscoveredFolder_(folderQueue, candidates, manifest, state, queueEntry) {
  const candidateStartRow = Number(queueEntry[6]) || 2;
  let manifestStartRow = Number(queueEntry[7]) || 0;
  let manifestCount = Number(queueEntry[8]) || 0;
  let candidateLastRow = candidates.getLastRow();

  if (queueEntry[5] !== 'FINALIZING') {
    const candidateFiles = readCandidateFiles_(candidates, candidateStartRow);
    const manifestRows = buildDiscoveredManifestRows_(candidateFiles);
    manifestStartRow = manifest.getLastRow() + 1;
    manifestCount = manifestRows.length;
    folderQueue.getRange(state.queueRow, 5, 1, 5).setValues([[
      '', 'FINALIZING', candidateStartRow, manifestStartRow, manifestCount
    ]]);
    SpreadsheetApp.flush();
    if (manifestCount) {
      writeRowsInBatches_(manifest, manifestRows, manifestStartRow, 8);
    }
  } else if (candidateLastRow >= candidateStartRow && manifestCount) {
    const candidateFiles = readCandidateFiles_(candidates, candidateStartRow);
    const manifestRows = buildDiscoveredManifestRows_(candidateFiles);
    if (manifestRows.length !== manifestCount) {
      throw new Error('Dữ liệu manifest của thư mục "' + queueEntry[1] + '" không khớp.');
    }
    writeRowsInBatches_(manifest, manifestRows, manifestStartRow, 8);
  }

  candidateLastRow = candidates.getLastRow();
  if (candidateLastRow >= candidateStartRow) {
    candidates.getRange(
      candidateStartRow, 1, candidateLastRow - candidateStartRow + 1, 8
    ).clearContent();
  }
  folderQueue.getRange(state.queueRow, 5, 1, 5).setValues([[
    '', 'DONE', candidateStartRow, manifestStartRow, manifestCount
  ]]);
  return queueEntry[5] === 'FINALIZING' ? 0 : manifestCount;
}

function readCandidateFiles_(candidates, startRow) {
  const lastRow = candidates.getLastRow();
  if (lastRow < startRow) return [];
  return candidates.getRange(startRow, 1, lastRow - startRow + 1, 8)
    .getDisplayValues()
    .filter(function (row) { return !!row[0]; })
    .map(function (row) {
      return {
        id: row[0],
        name: row[1],
        mimeType: row[2],
        url: row[3],
        folderId: row[4],
        folderName: row[5],
        updatedAt: row[6],
        parentId: row[7]
      };
    });
}

function buildDiscoveredManifestRows_(candidateFiles) {
  if (!candidateFiles.length) return [];
  return latestFilesOnly_(candidateFiles)
    .sort(function (left, right) {
      return left.name.localeCompare(right.name, undefined, {
        numeric: true,
        sensitivity: 'base'
      });
    })
    .map(function (file) {
      return [
        file.id, file.name, file.mimeType, file.url, file.folderId,
        file.folderName, file.updatedAt, ''
      ];
    });
}

function prepareIncrementalBuild_(database, manifest, staging, sheetProgress, state) {
  const properties = PropertiesService.getScriptProperties();
  const activeId = Number(PropertiesService.getScriptProperties()
    .getProperty('ACTIVE_INDEX_SHEET_ID'));
  const active = activeId ? getSheetById_(database, activeId) : null;
  const parserChanged = !!active &&
    properties.getProperty('INDEX_PARSER_VERSION') !== CONFIG.RECORD_PARSER_VERSION;
  state.hadActiveIndex = !!active;
  const activeRows = active ? readIndexRows_(active) : [];
  const rowsByFileId = Object.create(null);
  const rowsByDrawingKey = Object.create(null);
  const rowsByDrawingOnly = Object.create(null);
  activeRows.forEach(function (row) {
    const fileId = String(row[0] || '');
    if (!fileId) return;
    if (!rowsByFileId[fileId]) rowsByFileId[fileId] = [];
    rowsByFileId[fileId].push(row);
    const drawingOnlyKey = getDrawingFileKey_(row[1]);
    if (drawingOnlyKey) {
      if (!rowsByDrawingOnly[drawingOnlyKey]) {
        rowsByDrawingOnly[drawingOnlyKey] = Object.create(null);
      }
      rowsByDrawingOnly[drawingOnlyKey][fileId] = rowsByFileId[fileId];
    }
    const drawingKey = getIndexedDrawingKey_(row[12], row[1]);
    if (!drawingKey) return;
    if (!rowsByDrawingKey[drawingKey]) rowsByDrawingKey[drawingKey] = Object.create(null);
    if (!rowsByDrawingKey[drawingKey][fileId]) {
      rowsByDrawingKey[drawingKey][fileId] = rowsByFileId[fileId];
    }
  });

  const lastRow = manifest.getLastRow();
  const discoveredRows = lastRow > 1
    ? manifest.getRange(2, 1, lastRow - 1, 8).getDisplayValues()
    : [];
  const discoveredIds = Object.create(null);
  const changedRows = [];
  const unchangedRows = [];
  discoveredRows.forEach(function (row) {
    const fileId = String(row[0] || '');
    if (!fileId) return;
    discoveredIds[fileId] = true;
    let indexedRows = parserChanged ? [] : rowsByFileId[fileId] || [];
    if (!indexedRows.length) {
      if (parserChanged) {
        changedRows.push(row);
        return;
      }
      const drawingKey = getIndexedDrawingKey_(row[4], row[1]);
      const indexedFiles = rowsByDrawingKey[drawingKey];
      let previousFileId = getNewestIndexedFileId_(indexedFiles);
      if (!previousFileId) {
        const drawingFiles = rowsByDrawingOnly[getDrawingFileKey_(row[1])];
        previousFileId = getNewestIndexedFileId_(drawingFiles);
        if (previousFileId) indexedRows = drawingFiles[previousFileId];
      }
      if (previousFileId) {
        if (indexedFiles && indexedFiles[previousFileId]) {
          indexedRows = indexedFiles[previousFileId];
        }
        discoveredIds[previousFileId] = true;
      }
    }
    const unchanged = indexedRows.length > 0;
    if (unchanged) {
      indexedRows.forEach(function (indexed) {
        const preserved = indexed.slice();
        preserved[0] = fileId;
        preserved[1] = row[1];
        preserved[12] = row[4];
        preserved[13] = row[5];
        if (preserved[11]) {
          const fragmentIndex = preserved[11].indexOf('#');
          const fragment = fragmentIndex === -1
            ? ''
            : preserved[11].slice(fragmentIndex);
          preserved[11] = row[3] + fragment;
        }
        unchangedRows.push(preserved);
      });
    } else {
      changedRows.push(row);
    }
  });

  const removedFileIds = Object.keys(rowsByFileId).filter(function (fileId) {
    return !discoveredIds[fileId];
  });
  const hasChanges = changedRows.length > 0 || removedFileIds.length > 0 || !active;
  if (!hasChanges) return false;

  staging.clearContents();
  staging.getRange(1, 1, 1, CONFIG.DATA_HEADERS.length).setValues([CONFIG.DATA_HEADERS]);
  sheetProgress.clearContents();
  sheetProgress.getRange(1, 1, 1, 8).setValues([[
    'File ID', 'Sheet ID', 'File Name', 'Sheet Name', 'Folder ID',
    'Folder Name', 'Status', 'Records'
  ]]);
  if (unchangedRows.length) {
    writeRowsInBatches_(
      staging, unchangedRows, staging.getLastRow() + 1, CONFIG.DATA_HEADERS.length
    );
  }
  manifest.clearContents();
  manifest.getRange(1, 1, 1, 8).setValues([[
    'File ID', 'File Name', 'MIME Type', 'URL', 'Folder ID', 'Folder Name',
    'Ngày cập nhật', 'Version'
  ]]);
  if (changedRows.length) {
    writeRowsInBatches_(manifest, changedRows, 2, 8);
  }
  state.changedFiles = changedRows.length;
  state.processed = 0;
  state.manifestRow = 2;
  state.nextStagingRow = unchangedRows.length + 2;
  state.records = unchangedRows.length;
  state.totalSheets = 0;
  state.completedSheets = 0;
  state.currentFileId = '';
  state.currentFileVersion = 'V1';
  state.currentFileName = '';
  state.currentFileSheetIndex = 0;
  state.currentFileRecordCount = 0;
  state.currentSheetName = '';
  state.currentSheetStartRow = 0;
  state.currentSheetPreviousRecords = 0;
  state.retrySheetKey = '';
  state.retryCount = 0;
  state.currentFileStartedAt = '';
  state.lastCompletedSheetName = '';
  state.unsupported = 0;
  state.errors = 0;
  state.errorMessages = [];
  state.warnings = 0;
  state.warningMessages = [];
  return true;
}

function getIndexedDrawingKey_(folderId, fileName) {
  const drawingKey = getDrawingFileKey_(fileName);
  return folderId && drawingKey ? String(folderId) + '\u001f' + drawingKey : '';
}

function getNewestIndexedFileId_(filesById) {
  if (!filesById) return '';
  return Object.keys(filesById).reduce(function (newestId, fileId) {
    if (!newestId) return fileId;
    const currentRows = filesById[fileId] || [];
    const newestRows = filesById[newestId] || [];
    const currentDate = currentRows.length
      ? new Date(currentRows[0][14]).getTime() || 0
      : 0;
    const newestDate = newestRows.length
      ? new Date(newestRows[0][14]).getTime() || 0
      : 0;
    return currentDate > newestDate ? fileId : newestId;
  }, '');
}

function processBuildChunk_(database, state, maxMillis) {
  const properties = PropertiesService.getScriptProperties();
  const staging = getSheetById_(database, state.stageId);
  const manifest = getSheetById_(database, state.manifestId);
  const sheetProgress = getSheetById_(database, state.sheetProgressId);
  const folderQueue = getSheetById_(database, state.folderQueueId);
  const candidates = getSheetById_(database, state.candidatesId);
  if (!staging || !manifest || !sheetProgress || !folderQueue || !candidates) {
    throw new Error(
      'Không tìm thấy sheet tạm của lượt quét (Index_build, Manifest, Sheet_build, ' +
      'Folder_queue_build hoặc Candidate_build). ' +
      'Lượt cũ đã mất trạng thái; bấm Quét lại Drive để khởi tạo lượt mới.'
    );
  }

  state.nextStagingRow = staging.getLastRow() + 1;
  state.records = Math.max(0, state.nextStagingRow - 2);
  state.totalSheets = Math.max(0, sheetProgress.getLastRow() - 1);
  state.completedSheets = countCompletedSheets_(sheetProgress);

  const started = Date.now();
  const timeBudget = maxMillis > 0
    ? Math.min(maxMillis, CONFIG.CHUNK_MILLIS)
    : CONFIG.CHUNK_MILLIS;
  while (Date.now() - started < timeBudget) {
    state.manifestLastRow = manifest.getLastRow();
    if (state.phase === 'discover') {
      const discovery = discoverNextDriveFolder_(
        folderQueue, candidates, manifest, state
      );
      state.manifestLastRow = manifest.getLastRow();
      if (discovery.complete) {
        state.discoveryComplete = true;
        state.phase = 'read';
        const hasChanges = prepareIncrementalBuild_(
          database, manifest, staging, sheetProgress, state
        );
        state.manifestLastRow = manifest.getLastRow();
        state.readLimitRow = state.manifestLastRow;
        if (!hasChanges) {
          const activeId = Number(properties.getProperty('ACTIVE_INDEX_SHEET_ID'));
          const active = activeId ? getSheetById_(database, activeId) : null;
          const status = {
            state: 'ready',
            processed: 0,
            total: state.discoveredFiles || 0,
            records: active ? Math.max(0, active.getLastRow() - 1) : 0,
            completedSheets: 0,
            totalSheets: 0,
            unsupported: 0,
            errors: 0,
            completedAt: new Date().toISOString(),
            message: 'Không có bản vẽ mới hoặc cập nhật. Giữ nguyên chỉ mục hiện tại.'
          };
          properties.deleteProperty('BUILD_STATE');
          removeContinuationTriggers_();
          removeAbandonedBuildSheets_(database);
          recordStatus_(status);
          return { ok: true, ...status };
        }
      } else if (discovery.rowsAdded > 0) {
        saveBuildProgress_(properties, state);
        continue;
      } else {
        saveBuildProgress_(properties, state);
        continue;
      }
      saveBuildProgress_(properties, state);
      if (state.manifestRow > state.readLimitRow && state.discoveryComplete) break;
    }

    if (state.manifestRow > state.readLimitRow) {
      if (state.discoveryComplete) break;
      state.phase = 'discover';
      continue;
    }

    const entry = manifest.getRange(state.manifestRow, 1, 1, 8).getDisplayValues()[0];
    const fileId = entry[0];
    if (!fileId) {
      advanceBuildManifest_(state);
      saveBuildProgress_(properties, state);
      continue;
    }

    if (state.currentFileId !== fileId) {
      state.currentFileId = fileId;
      state.currentFileSheetIndex = 0;
      state.currentFileRecordCount = 0;
      state.retrySheetKey = '';
      state.retryCount = 0;
    }
    state.currentFileName = entry[1];
    state.currentFileStartedAt = state.currentFileStartedAt || new Date().toISOString();
    saveBuildProgress_(properties, state);

    if (!isSupportedDrawingFile_(entry[1], entry[2])) {
      state.unsupported += 1;
      state.errors += 1;
      if (state.errorMessages.length < 25) {
        state.errorMessages.push(entry[1] + ': Định dạng file chưa được hỗ trợ.');
      }
      advanceBuildManifest_(state);
      clearCurrentBuildFile_(state);
      saveBuildProgress_(properties, state);
      continue;
    }

    let source;
    try {
      const driveFile = DriveApp.getFileById(fileId);
      source = openDrawingSpreadsheet_(driveFile);
    } catch (error) {
      state.errors += 1;
      if (state.errorMessages.length < 25) {
        state.errorMessages.push(entry[1] + ': ' + error.message);
      }
      advanceBuildManifest_(state);
      clearCurrentBuildFile_(state);
      saveBuildProgress_(properties, state);
      continue;
    }

    try {
      const sourceInfo = {
        id: fileId,
        name: entry[1],
        url: entry[3],
        folderId: entry[4],
        folderName: entry[5]
      };
      const sourceSheets = source.spreadsheet.getSheets();
      state.currentFileVersion = getDrawingRevisionInfo_(sourceSheets[0]).version;
      const progressRows = registerBuildFileSheets_(
        sheetProgress, state, sourceSheets, sourceInfo
      );
      state.currentFileRecordCount = countFileSheetRecords_(sheetProgress, progressRows);
      state.totalSheets = Math.max(0, sheetProgress.getLastRow() - 1);
      saveBuildProgress_(properties, state);

      while (state.currentFileSheetIndex < sourceSheets.length &&
        Date.now() - started < timeBudget) {
        const sheetIndex = state.currentFileSheetIndex;
        const sheet = sourceSheets[sheetIndex];
        const progressRow = progressRows[sheetIndex];
        const progressStatus = sheetProgress.getRange(progressRow, 7).getDisplayValue();
        if (progressStatus === 'READY' || progressStatus === 'FAILED') {
          if (progressStatus === 'READY') {
            state.lastCompletedSheetName = sheet.getName();
          }
          state.currentFileSheetIndex += 1;
          continue;
        }

        const sheetKey = fileId + '\u001f' + sheet.getSheetId();
        if (progressStatus === 'IN_PROGRESS') {
          const lastStagingRow = staging.getLastRow();
          if (lastStagingRow >= state.currentSheetStartRow) {
            staging.getRange(
              state.currentSheetStartRow, 1,
              lastStagingRow - state.currentSheetStartRow + 1,
              CONFIG.DATA_HEADERS.length
            ).clearContent();
          }
          state.records = state.currentSheetPreviousRecords;
          state.nextStagingRow = state.currentSheetStartRow;
          sheetProgress.getRange(progressRow, 7, 1, 2).setValues([['PENDING', 0]]);
        }
        if (state.retrySheetKey === sheetKey && state.retryCount >= 3) {
          state.errors += 1;
          if (state.errorMessages.length < 25) {
            state.errorMessages.push(
              entry[1] + ' / ' + sheet.getName() +
              ': Apps Script đã timeout 3 lần khi đọc sheet này.'
            );
          }
          sheetProgress.getRange(progressRow, 7, 1, 2).setValues([['FAILED', 0]]);
          state.currentFileSheetIndex += 1;
          state.retrySheetKey = '';
          state.retryCount = 0;
          state.completedSheets = countCompletedSheets_(sheetProgress);
          saveBuildProgress_(properties, state);
          continue;
        }

        if (state.retrySheetKey === sheetKey) state.retryCount += 1;
        else {
          state.retrySheetKey = sheetKey;
          state.retryCount = 1;
        }
        state.currentSheetName = sheet.getName();
        state.currentSheetStartRow = state.nextStagingRow;
        state.currentSheetPreviousRecords = state.records;
        state.currentFileStartedAt = new Date().toISOString();
        sheetProgress.getRange(progressRow, 7, 1, 2).setValues([['IN_PROGRESS', 0]]);
        saveBuildProgress_(properties, state);

        try {
          const extracted = extractSheetRecords_(sheet, sourceInfo);
          const versioned = extracted.map(function (row) {
            return row.slice(0, 14).concat(
              [entry[6], state.currentFileVersion],
              row.slice(14)
            );
          });
          if (versioned.length) {
            writeRowsInBatches_(
              staging, versioned, state.nextStagingRow, CONFIG.DATA_HEADERS.length
            );
          }
          state.nextStagingRow += versioned.length;
          state.records += versioned.length;
          state.currentFileRecordCount += versioned.length;
          sheetProgress.getRange(progressRow, 7, 1, 2)
            .setValues([['READY', versioned.length]]);
          state.completedSheets = countCompletedSheets_(sheetProgress);
          state.lastCompletedSheetName = sheet.getName();
          state.currentFileSheetIndex += 1;
          state.retrySheetKey = '';
          state.retryCount = 0;
        } catch (error) {
          state.errors += 1;
          if (state.errorMessages.length < 25) {
            state.errorMessages.push(entry[1] + ' / ' + sheet.getName() + ': ' + error.message);
          }
          sheetProgress.getRange(progressRow, 7, 1, 2).setValues([['FAILED', 0]]);
          state.currentFileSheetIndex += 1;
          state.retrySheetKey = '';
          state.retryCount = 0;
          state.completedSheets = countCompletedSheets_(sheetProgress);
        }
        saveBuildProgress_(properties, state);
      }

      if (state.currentFileSheetIndex >= sourceSheets.length) {
        if (!state.currentFileRecordCount) {
          state.warnings = (state.warnings || 0) + 1;
          state.warningMessages = state.warningMessages || [];
          if (state.warningMessages.length < 25) {
            state.warningMessages.push(
              entry[1] + ': Không có dòng dữ liệu đủ Product Code để lập chỉ mục; đã bỏ qua file.'
            );
          }
        }
        advanceBuildManifest_(state);
        clearCurrentBuildFile_(state);
        if (source.temporaryId) trashTemporaryConversion_(source.temporaryId);
        saveBuildProgress_(properties, state);
      }
    } catch (error) {
      state.errors += 1;
      if (state.errorMessages.length < 25) {
        state.errorMessages.push(entry[1] + ': ' + error.message);
      }
      advanceBuildManifest_(state);
      clearCurrentBuildFile_(state);
      if (source.temporaryId) trashTemporaryConversion_(source.temporaryId);
      saveBuildProgress_(properties, state);
    }
  }

  state.manifestLastRow = manifest.getLastRow();
  saveBuildProgress_(properties, state);
  if (!state.discoveryComplete || state.manifestRow <= state.manifestLastRow) {
    scheduleContinuation_();
    return getIndexStatus();
  }

  if (state.manifestLastRow < 2 && staging.getLastRow() < 2 &&
    state.forceFullRescan) {
    throw new Error(
      'Không tìm thấy file bảng tính nào trong thư mục Drive "' +
      DriveApp.getFolderById(getDriveFolderId_()).getName() + '".'
    );
  }

  if (state.errors) {
    const status = {
      state: 'failed',
      processed: state.processed,
      total: state.manifestLastRow - 1,
      records: state.records,
      completedSheets: state.completedSheets,
      totalSheets: state.totalSheets,
      lastCompletedSheetName: state.lastCompletedSheetName,
      unsupported: state.unsupported,
      errors: state.errors,
      errorMessages: state.errorMessages,
      message: 'Không cập nhật chỉ mục: có file không đọc được. Chỉ mục cũ được giữ nguyên.'
    };
    properties.deleteProperty('BUILD_STATE');
    removeContinuationTriggers_();
    removeAbandonedBuildSheets_(database);
    recordStatus_(status);
    return { ok: false, ...status };
  }

  archiveSupersededLatestRows_(staging);
  swapStagingIndex_(database, staging);
  properties.setProperty('INDEX_PARSER_VERSION', CONFIG.RECORD_PARSER_VERSION);
  markIndexDataChanged_();
  properties.deleteProperty('BUILD_STATE');
  removeContinuationTriggers_();
  removeAbandonedBuildSheets_(database);

  const status = {
    state: 'ready',
    processed: state.processed,
    total: state.manifestLastRow - 1,
    records: state.records,
    completedSheets: state.completedSheets,
    totalSheets: state.totalSheets,
    lastCompletedSheetName: state.lastCompletedSheetName,
    unsupported: state.unsupported,
    errors: 0,
    warnings: state.warnings || 0,
    warningMessages: state.warningMessages || [],
    completedAt: new Date().toISOString(),
    message: (state.warnings
      ? 'Đã cập nhật chỉ mục; có ' + state.warnings +
      ' file không có dòng dữ liệu đủ Product Code nên được bỏ qua.'
      : 'Đã quét xong và cập nhật chỉ mục từ các file bảng tính đọc được.')
  };
  recordStatus_(status);
  return { ok: true, ...status };
}

function saveBuildProgress_(properties, state) {
  state.lastProgressAt = new Date().toISOString();
  properties.setProperty('BUILD_STATE', JSON.stringify(state));
  properties.setProperty('INDEX_STATUS', JSON.stringify({
    state: 'building',
    processed: state.processed,
    total: state.manifestLastRow - 1,
    phase: state.phase || 'discover',
    discoveredFiles: state.discoveredFiles || 0,
    discoveredFolderName: state.discoveredFolderName || '',
    discoveredFolders: Math.max(0, (state.queueRow || 2) - 2),
    records: state.records,
    completedSheets: state.completedSheets || 0,
    totalSheets: state.totalSheets || 0,
    currentSheetName: state.currentSheetName || '',
    lastCompletedSheetName: state.lastCompletedSheetName || '',
    unsupported: state.unsupported,
    errors: state.errors,
    warnings: state.warnings || 0,
    currentFileName: state.currentFileName || '',
    currentFileStartedAt: state.currentFileStartedAt || '',
    message: state.forceFullRescan
      ? state.phase === 'discover'
        ? 'Đang chuẩn bị quét lại toàn bộ dữ liệu để bổ sung mã vật liệu.'
        : 'Đang quét lại toàn bộ dữ liệu để bổ sung mã vật liệu.'
      : state.phase === 'discover'
        ? 'Đang liệt kê file trong các thư mục Drive.'
        : 'Đang đọc dữ liệu từ các file chưa có trong chỉ mục.'
  }));
}

function registerBuildFileSheets_(sheetProgress, state, sheets, source) {
  const rowBySheetId = Object.create(null);
  if (sheetProgress.getLastRow() > 1) {
    sheetProgress.getRange(2, 1, sheetProgress.getLastRow() - 1, 2)
      .getDisplayValues()
      .forEach(function (row, index) {
        if (row[0] === source.id) rowBySheetId[row[1]] = index + 2;
      });
  }

  const missingRows = [];
  const missingSheets = [];
  sheets.forEach(function (sheet) {
    if (rowBySheetId[sheet.getSheetId()]) return;
    missingSheets.push(sheet);
    missingRows.push([
      source.id, String(sheet.getSheetId()), source.name, sheet.getName(),
      source.folderId, source.folderName, 'PENDING', 0
    ]);
  });
  if (missingRows.length) {
    const firstRow = sheetProgress.getLastRow() + 1;
    writeRowsInBatches_(sheetProgress, missingRows, firstRow, 8);
    missingSheets.forEach(function (sheet, index) {
      rowBySheetId[sheet.getSheetId()] = firstRow + index;
    });
  }

  state.totalSheets = Math.max(0, sheetProgress.getLastRow() - 1);
  return sheets.map(function (sheet) {
    const row = rowBySheetId[sheet.getSheetId()];
    if (!row) throw new Error('Không đăng ký được sheet "' + sheet.getName() + '".');
    return row;
  });
}

function countCompletedSheets_(sheetProgress) {
  if (!sheetProgress || sheetProgress.getLastRow() < 2) return 0;
  return sheetProgress.getRange(2, 7, sheetProgress.getLastRow() - 1, 1)
    .getDisplayValues()
    .filter(function (row) {
      return row[0] === 'READY';
    }).length;
}

function countFileSheetRecords_(sheetProgress, progressRows) {
  if (!progressRows.length) return 0;
  const sheetRows = sheetProgress.getRange(
    2, 7, sheetProgress.getLastRow() - 1, 2
  ).getDisplayValues();
  const selectedRows = Object.create(null);
  progressRows.forEach(function (row) {
    selectedRows[row] = true;
  });
  return sheetRows.reduce(function (total, progress, index) {
    return selectedRows[index + 2] && progress[0] === 'READY'
      ? total + (Number(progress[1]) || 0)
      : total;
  }, 0);
}

function advanceBuildManifest_(state) {
  state.manifestRow += 1;
  state.processed += 1;
}

function clearCurrentBuildFile_(state) {
  state.currentFileId = '';
  state.currentFileName = '';
  state.currentFileSheetIndex = 0;
  state.currentFileRecordCount = 0;
  state.currentSheetName = '';
  state.currentSheetStartRow = 0;
  state.currentSheetPreviousRecords = 0;
  state.currentFileStartedAt = '';
  state.retrySheetKey = '';
  state.retryCount = 0;
}

function getIndexStatus(catalogType) {
  requireDrawingAccess_('viewer');
  const selectedType = normalizeCatalogType_(catalogType);
  const properties = PropertiesService.getScriptProperties();
  let build = selectedType === 'buzai'
    ? properties.getProperty('BUILD_STATE')
    : null;
  if (build && recoverStaleBuild_(build)) {
    build = null;
  }
  if (build) {
    const state = JSON.parse(build);
    const lastProgress = new Date(state.lastProgressAt || state.startedAt || 0).getTime();
    const staleAfterMillis = 6 * 60 * 1000;
    if ((!lastProgress || Date.now() - lastProgress > staleAfterMillis) &&
      !hasContinuationTrigger_()) {
      scheduleContinuation_();
    }
    return {
      ok: true,
      state: 'building',
      processed: state.processed,
      total: Math.max(0, state.manifestLastRow - 1),
      phase: state.phase || 'discover',
      discoveredFiles: state.discoveredFiles || 0,
      discoveredFolderName: state.discoveredFolderName || '',
      discoveredFolders: Math.max(0, (state.queueRow || 2) - 2),
      records: state.records,
      completedSheets: state.completedSheets || 0,
      totalSheets: state.totalSheets || 0,
      currentSheetName: state.currentSheetName || '',
      lastCompletedSheetName: state.lastCompletedSheetName || '',
      unsupported: state.unsupported,
      errors: state.errors,
      warnings: state.warnings || 0,
      currentFileName: state.currentFileName || '',
      currentFileStartedAt: state.currentFileStartedAt || '',
      message: state.phase === 'discover'
        ? 'Đang liệt kê file trong các thư mục Drive.'
        : 'Đang đọc dữ liệu từ các file chưa có trong chỉ mục.'
    };
  }
  const saved = properties.getProperty('INDEX_STATUS');
  const status = selectedType === 'buzai' && saved ? JSON.parse(saved) : {
    ok: true,
    state: 'ready',
    message: ''
  };
  const dataVersion = properties.getProperty('INDEX_DATA_VERSION') || '0';
  const cache = CacheService.getScriptCache();
  const countCacheKey = 'record_count_v1_' + selectedType + '_' + dataVersion;
  const cachedCount = cache.get(countCacheKey);
  if (cachedCount !== null) {
    status.records = Number(cachedCount);
  } else {
    status.records = getTotalIndexedRecordCount_(
      ensureDatabaseSpreadsheet_(),
      selectedType
    );
    try {
      cache.put(countCacheKey, String(status.records), CONFIG.SEARCH_CACHE_TTL_SECONDS);
    } catch (error) {
      Logger.log('Không lưu được cache tổng số dòng: ' + error.message);
    }
  }
  if (selectedType !== 'buzai') {
    status.state = status.records ? 'ready' : 'not_ready';
    status.message = status.records
      ? 'Đã có dữ liệu ' + CONFIG.CATALOG_INDEX_SHEET_NAMES[selectedType] + '.'
      : 'Chưa có dữ liệu ' + CONFIG.CATALOG_INDEX_SHEET_NAMES[selectedType] +
      '. Hãy dùng nút phân loại tương ứng để lập chỉ mục.';
  }
  return status;
}

function getTotalIndexedRecordCount_(database, catalogType) {
  const selectedType = normalizeCatalogType_(catalogType);
  const active = getCatalogIndexSheet_(database, selectedType);
  const older = getOlderDataSheet_(selectedType);
  const activeCount = active ? Math.max(0, active.getLastRow() - 1) : 0;
  const olderCount = Math.max(0, older.getLastRow() - 1);
  return activeCount + olderCount;
}

function recoverStaleBuild_(serializedState) {
  const state = JSON.parse(serializedState);
  const lastProgress = new Date(
    state.lastProgressAt || state.startedAt || 0
  ).getTime();
  const staleLimitMillis = 10 * 60 * 1000;
  if (lastProgress && Date.now() - lastProgress <= staleLimitMillis) return false;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return false;
  try {
    const properties = PropertiesService.getScriptProperties();
    const latestBuild = properties.getProperty('BUILD_STATE');
    if (!latestBuild) return true;
    const latestState = JSON.parse(latestBuild);
    const latestProgress = new Date(
      latestState.lastProgressAt || latestState.startedAt || 0
    ).getTime();
    if (latestProgress && Date.now() - latestProgress <= staleLimitMillis) {
      return false;
    }

    const database = ensureDatabaseSpreadsheet_();
    if (hasBuildSheets_(database, latestState)) {
      if (!hasContinuationTrigger_()) scheduleContinuation_();
      return false;
    }

    properties.deleteProperty('BUILD_STATE');
    removeContinuationTriggers_();
    removeAbandonedBuildSheets_(database);
    recordStatus_({
      state: 'failed',
      processed: latestState.processed || 0,
      total: Math.max(0, (latestState.manifestLastRow || 1) - 1),
      records: latestState.records || 0,
      completedSheets: latestState.completedSheets || 0,
      totalSheets: latestState.totalSheets || 0,
      discoveredFiles: latestState.discoveredFiles || 0,
      errorMessages: [],
      message: 'Không thể tiếp tục lượt quét vì thiếu sheet tiến độ. Chỉ mục cũ vẫn được giữ nguyên; hãy bấm Quét lại Drive để tạo lượt mới.'
    });
    return true;
  } finally {
    lock.releaseLock();
  }
}

function normalizeDate_(value) {
  const date = new Date(value);
  return isNaN(date.getTime()) ? String(value || '') : date.toISOString();
}

function parseVersionNumber_(value) {
  const match = /^V(\d+)$/i.exec(String(value || '').trim());
  return match ? Number(match[1]) : 0;
}

function latestFilesOnly_(files) {
  const byKey = Object.create(null);
  files.forEach(function (file) {
    if (isGoogleDriveCopyFileName_(file.name)) return;
    const key = file.folderId + '\u001f' + getDrawingFileKey_(file.name);
    const current = byKey[key];
    if (!current || new Date(file.updatedAt).getTime() >
      new Date(current.updatedAt).getTime()) {
      byKey[key] = file;
    }
  });
  return Object.keys(byKey).map(function (key) {
    return byKey[key];
  });
}

function archiveSupersededLatestRows_(staging) {
  const properties = PropertiesService.getScriptProperties();
  const activeId = Number(properties.getProperty('ACTIVE_INDEX_SHEET_ID'));
  if (!activeId) return;
  const active = getSheetById_(ensureDatabaseSpreadsheet_(), activeId);
  if (!active || active.getLastRow() < 2) return;

  const stagedKeys = Object.create(null);
  if (staging.getLastRow() > 1) {
    const newRows = staging.getRange(
      2, 1, staging.getLastRow() - 1, CONFIG.DATA_HEADERS.length
    ).getDisplayValues();
    newRows.forEach(function (row) {
      const key = String(row[12] || row[13] || '') + '\u001f' + getDrawingFileKey_(row[1]);
      stagedKeys[key] = { fileId: String(row[0] || ''), updatedAt: normalizeDate_(row[14]) };
    });
  }

  const previousRows = active.getRange(
    2, 1, active.getLastRow() - 1, Math.max(active.getLastColumn(), CONFIG.DATA_HEADERS.length)
  ).getDisplayValues();
  const archived = [];
  const filesToMove = Object.create(null);
  previousRows.forEach(function (row) {
    const key = String(row[12] || row[13] || '') + '\u001f' + getDrawingFileKey_(row[1]);
    const replacement = stagedKeys[key];
    if (!replacement) return;
    const oldId = String(row[0] || '');
    const oldDate = normalizeDate_(row[14]);
    if (replacement.fileId === oldId &&
      (!row[14] || replacement.updatedAt === oldDate)) return;
    const replacementTime = new Date(replacement.updatedAt).getTime();
    const oldTime = new Date(oldDate).getTime();
    if (replacement.fileId !== oldId &&
      Number.isFinite(replacementTime) && Number.isFinite(oldTime) &&
      replacementTime <= oldTime) return;
    archived.push(normalizeIndexRow_(row));
    if (oldId && replacement.fileId !== oldId) filesToMove[oldId] = true;
  });
  if (!archived.length) return;

  appendOlderRows_(archived);
  const olderFolder = getOrCreateOlderFolder_();
  Object.keys(filesToMove).forEach(function (fileId) {
    moveFileToFolderIfNeeded_(DriveApp.getFileById(fileId), olderFolder);
  });
}

function normalizeIndexRow_(row, expectedWidth) {
  const width = Math.max(
    CONFIG.DATA_HEADERS.length,
    row.length,
    Number(expectedWidth) || 0
  );
  const normalized = row.slice(0, width);
  while (normalized.length < width) normalized.push('');
  if (!normalized[14]) normalized[14] = new Date().toISOString();
  if (!normalized[15]) normalized[15] = 'V1';
  return normalized;
}

function getIndexDataWidth_(sheet) {
  return Math.max(CONFIG.DATA_HEADERS.length, sheet.getLastColumn());
}

function getCatalogDataHeaders_(sheet) {
  return sheet.getRange(1, 1, 1, getIndexDataWidth_(sheet)).getDisplayValues()[0];
}

function appendOlderRows_(rows, catalogType) {
  if (!rows.length) return [];
  const sheet = getOlderDataSheet_(catalogType);
  const existing = Object.create(null);
  if (sheet.getLastRow() > 1) {
    const width = getIndexDataWidth_(sheet);
    sheet.getRange(2, 1, sheet.getLastRow() - 1, width)
      .getDisplayValues()
      .forEach(function (row) {
        existing[archiveRecordKey_(row)] = true;
      });
  }
  const unique = rows.filter(function (row) {
    return !existing[archiveRecordKey_(row)];
  });
  if (unique.length) {
    try {
      writeRowsInBatches_(sheet, unique, sheet.getLastRow() + 1, getIndexDataWidth_(sheet));
    } catch (error) {
      try {
        removeOlderRows_(unique, catalogType);
      } catch (rollbackError) {
        throw new Error(
          'Không thể ghi đầy đủ dữ liệu Older: ' + error.message +
          ' | rollback Older thất bại: ' + rollbackError.message
        );
      }
      throw error;
    }
  }
  return unique;
}

function removeOlderRows_(rows, catalogType) {
  if (!rows.length) return;
  const sheet = getOlderDataSheet_(catalogType);
  if (sheet.getLastRow() < 2) return;
  const removeKeys = Object.create(null);
  rows.forEach(function (row) {
    removeKeys[archiveRecordKey_(row)] = true;
  });
  const width = getIndexDataWidth_(sheet);
  const existing = sheet.getRange(
    2, 1, sheet.getLastRow() - 1, width
  ).getDisplayValues();
  const retained = existing.filter(function (row) {
    return !removeKeys[archiveRecordKey_(row)];
  });
  const headers = sheet.getRange(1, 1, 1, width).getDisplayValues()[0];
  sheet.clearContents();
  sheet.getRange(1, 1, 1, width).setValues([headers]);
  writeRowsInBatches_(sheet, retained, 2, width);
}

function archiveRecordKey_(row) {
  return [
    row[0], row[15], row[2], row[3], row[4], row[5], row[7], row[8], row[22],
    row[24], row[27], row[29]
  ].join('\u001f');
}

function getOrCreateOlderFolder_() {
  const root = DriveApp.getFolderById(getDriveFolderId_());
  const matches = root.getFoldersByName(CONFIG.OLDER_FOLDER_NAME);
  if (matches.hasNext()) return matches.next();
  return root.createFolder(CONFIG.OLDER_FOLDER_NAME);
}

function reconcileGoogleDriveCopyFilesInOlder_() {
  const root = DriveApp.getFolderById(getDriveFolderId_());
  const olderFolders = root.getFoldersByName(CONFIG.OLDER_FOLDER_NAME);
  if (!olderFolders.hasNext()) return { restored: 0, removedRows: 0 };

  const originalFilesByName = Object.create(null);
  const collectOriginalFiles = function (folder) {
    if (folder.getId() === getOrCreateOlderFolder_().getId()) return;
    const files = folder.getFiles();
    while (files.hasNext()) {
      const file = files.next();
      if (!isGoogleDriveCopyFileName_(file.getName())) {
        const key = getDrawingFileKey_(file.getName());
        if (!key) continue;
        originalFilesByName[key] = {
          file: file,
          folder: folder
        };
      }
    }
    const children = folder.getFolders();
    while (children.hasNext()) collectOriginalFiles(children.next());
  };
  collectOriginalFiles(root);
  if (CONFIG.ROUTING_OTHER_FOLDER_ID) {
    try {
      const otherFolder = getRoutingOtherFolder_();
      if (!folderIsWithinRoot_(otherFolder, root.getId())) {
        collectOriginalFiles(otherFolder);
      }
    } catch (otherError) {
      Logger.log('Không quét được thư mục Other khi đối chiếu Older: ' + otherError.message);
    }
  }

  const v2OlderFileIds = Object.create(null);
  readIndexRows_(getOlderDataSheet_('v2')).forEach(function (row) {
    if (row[0]) v2OlderFileIds[String(row[0])] = true;
  });

  let restored = 0;
  const olderFolder = olderFolders.next();
  const copyFileIds = Object.create(null);
  const copies = olderFolder.getFiles();
  while (copies.hasNext()) {
    const copy = copies.next();
    if (!isGoogleDriveCopyFileName_(copy.getName())) continue;
    if (v2OlderFileIds[copy.getId()]) continue;
    const key = getDrawingFileKey_(copy.getName());
    copyFileIds[copy.getId()] = true;
    const original = key ? originalFilesByName[key] : null;
    if (original) {
      copy.moveTo(original.folder);
      restored += 1;
    }
  }

  let removedRows = 0;
  ['buzai', 'cfcpcList'].forEach(function (catalogType) {
    const sheet = getOlderDataSheet_(catalogType);
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return;
    const rows = readIndexRows_(sheet);
    const retained = rows.filter(function (row) {
      if (!copyFileIds[String(row[0] || '')]) return true;
      removedRows += 1;
      return false;
    });
    if (retained.length !== rows.length) {
      replaceIndexRows_(sheet, retained);
      markIndexDataChanged_();
    }
  });
  return { restored: restored, removedRows: removedRows };
}

function moveFileToFolderIfNeeded_(file, folder) {
  const parents = file.getParents();
  while (parents.hasNext()) {
    if (parents.next().getId() === folder.getId()) return;
  }
  file.moveTo(folder);
}

function getOlderDataSheet_(catalogType) {
  const selectedType = normalizeCatalogType_(catalogType);
  const spreadsheet = ensureOlderDatabaseSpreadsheet_();
  let sheet;
  if (selectedType === 'buzai') {
    sheet = getSheetById_(spreadsheet, CONFIG.OLDER_DATA_SHEET_ID);
    if (!sheet) throw new Error('Không tìm thấy tab Data Older Buzai đã cấu hình.');
    const currentName = CONFIG.OLDER_DATA_SHEET_NAMES.buzai;
    const namedSheet = getSheetByName_(spreadsheet, currentName);
    if (namedSheet && namedSheet.getSheetId() !== sheet.getSheetId()) {
      throw new Error(
        'Không thể đổi tên tab Older Buzai vì tab "' + currentName +
        '" đã tồn tại trong spreadsheet.'
      );
    }
    if (sheet.getName() !== currentName) sheet.setName(currentName);
  } else {
    sheet = getOrCreateOperationalSheet_(
      spreadsheet,
      CONFIG.OLDER_DATA_SHEET_NAMES[selectedType],
      CONFIG.DATA_HEADERS.length
    );
  }
  if (!sheet) throw new Error('Không tìm thấy tab Older đã chỉ định (gid 0).');
  ensureOlderHeaders_(sheet, selectedType);
  return sheet;
}

function ensureOlderHeaders_(sheet, catalogType) {
  let rawHeaders = null;
  if (catalogType === 'cfcpcList') {
    const sourceSheet = getCatalogIndexSheet_(
      ensureDatabaseSpreadsheet_(),
      catalogType
    );
    const sourceWidth = getIndexDataWidth_(sourceSheet);
    if (sourceWidth > CONFIG.DATA_HEADERS.length) {
      rawHeaders = sourceSheet.getRange(
        1,
        CONFIG.DATA_HEADERS.length + 1,
        1,
        sourceWidth - CONFIG.DATA_HEADERS.length
      ).getDisplayValues()[0];
    }
  }
  ensureCatalogDataHeaders_(sheet, catalogType, rawHeaders);
}

function ensureCatalogDataHeaders_(sheet, catalogType, rawHeaders) {
  const selectedType = normalizeCatalogType_(catalogType);
  let headers = CONFIG.DATA_HEADERS.slice();
  if (selectedType === 'cfcpcList') {
    const width = Math.max(CONFIG.DATA_HEADERS.length, sheet.getLastColumn());
    const existingExtra = width > CONFIG.DATA_HEADERS.length
      ? sheet.getRange(
        1,
        CONFIG.DATA_HEADERS.length + 1,
        1,
        width - CONFIG.DATA_HEADERS.length
      ).getDisplayValues()[0]
      : [];
    const extraHeaders = rawHeaders && rawHeaders.length
      ? rawHeaders.map(function (header) { return String(header || '').trim(); })
      : existingExtra;
    if (extraHeaders.length && extraHeaders.length !== CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT) {
      throw new Error('Schema CFCPCList phải chứa đúng 61 tiêu đề dữ liệu B:BJ.');
    }
    if (extraHeaders.length) {
      const hasConflictingHeader = existingExtra.some(function (header, index) {
        return header && header !== extraHeaders[index];
      });
      if (hasConflictingHeader) {
        throw new Error(
          'Tiêu đề dữ liệu B:BJ trong sheet không khớp với bản vẽ. ' +
          'Không ghi đè để bảo vệ dữ liệu hiện có.'
        );
      }
      headers = headers.concat(extraHeaders);
    }
  } else if (selectedType === 'v2') {
    headers = headers.concat(CONFIG.PDF_METADATA_HEADERS);
  }
  if (sheet.getMaxColumns() < headers.length) {
    sheet.insertColumnsAfter(
      sheet.getMaxColumns(),
      headers.length - sheet.getMaxColumns()
    );
  }
  if (sheet.getLastRow() > 0) {
    const actualWidth = Math.min(sheet.getLastColumn(), headers.length);
    if (actualWidth > 0) {
      const existing = sheet.getRange(1, 1, 1, actualWidth).getDisplayValues()[0];
      const hasMismatch = existing.some(Boolean) && existing.some(function (header, index) {
        if (selectedType === 'v2' && index >= CONFIG.DATA_HEADERS.length) {
          const legacyPdfHeaders = [
            'No.', '資 材 名', '仕 様', '部品コード',
            '使 用 箇 所', '使 用 区 分', '備 考'
          ];
          const legacyExpected = legacyPdfHeaders[index - CONFIG.DATA_HEADERS.length];
          return header && header !== headers[index] &&
            header !== legacyExpected &&
            !(index === CONFIG.DATA_HEADERS.length && header === CONFIG.PDF_OCR_TEXT_HEADER);
        }
        return header !== headers[index];
      });
      if (hasMismatch) {
        throw new Error(
          'Tiêu đề tab "' + sheet.getName() +
          '" không khớp schema dữ liệu. Không ghi đè để bảo vệ dữ liệu đã có.'
        );
      }
    }
  }
  const currentHeaders = sheet.getRange(1, 1, 1, headers.length).getDisplayValues()[0];
  if (currentHeaders.join('|') !== headers.join('|')) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return headers;
}

function ensureIndexHeaders_(sheet) {
  const width = sheet.getLastColumn();
  if (width < CONFIG.DATA_HEADERS.length) {
    sheet.getRange(1, width + 1, 1, CONFIG.DATA_HEADERS.length - width)
      .setValues([CONFIG.DATA_HEADERS.slice(width)]);
  }
  sheet.getRange(1, 1, 1, CONFIG.DATA_HEADERS.length).setValues([CONFIG.DATA_HEADERS]);
}

function ensurePdfOcrTextHeader_(sheet) {
  const column = CONFIG.DATA_HEADERS.length + CONFIG.PDF_METADATA_HEADERS.length + 1;
  if (sheet.getMaxColumns() < column) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), column - sheet.getMaxColumns());
  }
  const currentHeader = sheet.getLastColumn() >= column
    ? String(sheet.getRange(1, column).getDisplayValue() || '').trim()
    : '';
  if (currentHeader && currentHeader !== CONFIG.PDF_OCR_TEXT_HEADER) {
    throw new Error(
      'Cột ' + column + ' của tab "' + sheet.getName() +
      '" đã được dùng cho dữ liệu khác; không thể thêm nội dung OCR PDF an toàn.'
    );
  }
  if (!currentHeader) {
    sheet.getRange(1, column).setValue(CONFIG.PDF_OCR_TEXT_HEADER);
  }
}

function searchDriveDrawings(query) {
  requireDrawingAccess_('viewer');
  const term = String(query || '').trim().toLowerCase();
  if (term.length < 2) throw new Error('Nhập ít nhất 2 ký tự để tìm bản vẽ trong Drive.');
  const root = DriveApp.getFolderById(getDriveFolderId_());
  const results = [];
  collectMatchingDrawings_(root, root.getName(), term, results, 100);
  return { files: results, truncated: results.length === 100 };
}

function collectMatchingDrawings_(folder, path, term, results, limit) {
  if (results.length >= limit) return;
  const files = folder.getFiles();
  while (files.hasNext() && results.length < limit) {
    const file = files.next();
    if (!isSupportedDrawingFile_(file.getName(), file.getMimeType())) continue;
    if (file.getName() === CONFIG.DATABASE_NAME ||
      file.getName() === CONFIG.OLDER_DATABASE_NAME) continue;
    if (file.getName().toLowerCase().indexOf(term) === -1) continue;
    results.push({
      id: file.getId(),
      name: file.getName(),
      folderId: folder.getId(),
      folderName: folder.getName(),
      path: path,
      updatedAt: file.getLastUpdated().toISOString()
    });
  }
  const folders = folder.getFolders();
  while (folders.hasNext() && results.length < limit) {
    const child = folders.next();
    if (child.getName() === CONFIG.OLDER_FOLDER_NAME) continue;
    collectMatchingDrawings_(child, path + '/' + child.getName(), term, results, limit);
  }
}

function uploadAndUpdateDrawingVersion(
  fileName,
  mimeType,
  base64Data,
  targetFolderId,
  catalogType,
  routingData
) {
  requireDrawingAccess_('editor');
  const selectedType = normalizeCatalogType_(catalogType);
  const name = String(fileName || '').trim();
  const encoded = String(base64Data || '');
  const extension = /\.([^.]+)$/.exec(name);
  const extensionName = extension ? extension[1].toLowerCase() : '';
  const isPdfUpload = selectedType === 'v2' && extensionName === 'pdf';
  const allowedExtensions = selectedType === 'v2'
    ? ['xls', 'xlsx', 'xlsm', 'pdf']
    : ['xls', 'xlsx', 'xlsm'];
  if (!name || /[\\/]/.test(name) || !allowedExtensions.includes(extensionName)) {
    throw new Error(selectedType === 'v2'
      ? 'Danh mục V2 chỉ hỗ trợ file .pdf, .xls, .xlsx hoặc .xlsm.'
      : 'Chỉ hỗ trợ file bản vẽ .xls, .xlsx hoặc .xlsm.');
  }
  if (!encoded || !/^[A-Za-z0-9+/]*={0,2}$/.test(encoded)) {
    throw new Error('Dữ liệu file tải lên không hợp lệ.');
  }

  const bytes = Utilities.base64Decode(encoded);
  if (!bytes.length) throw new Error('File tải lên đang rỗng.');
  if (bytes.length > CONFIG.MAX_UPLOAD_BYTES) {
    throw new Error('File vượt quá giới hạn tải lên 35 MB.');
  }

  const requestedFolderId = String(targetFolderId || '').trim();
  const autoClassify = !requestedFolderId || requestedFolderId === '__AUTO__';
  const root = DriveApp.getFolderById(getDriveFolderId_());
  let target = null;
  if (!autoClassify) {
    target = DriveApp.getFolderById(requestedFolderId);
    if (!isAllowedDrawingFolder_(target, root.getId())) {
      throw new Error('Thư mục cập nhật phải nằm trong thư mục Drive mới hoặc thư mục Other.');
    }
    if (target.getName() === CONFIG.OLDER_FOLDER_NAME) {
      throw new Error('Không thể chọn thư mục Older làm nơi chứa bản vẽ hiện hành.');
    }
  }

  const mimeTypes = {
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    xlsm: 'application/vnd.ms-excel.sheet.macroEnabled.12',
    pdf: 'application/pdf'
  };
  const uploadMimeType = mimeTypes[extensionName] || String(mimeType || '');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Hệ thống đang cập nhật dữ liệu khác. Thử lại sau.');
  }
  let uploaded = null;
  try {
    assertIndexIsNotBuilding_();
    if (isPdfUpload || selectedType === 'cfcpcList' || routingData) {
      validateAndNormalizeSubmittedRoutingData_(routingData, selectedType, isPdfUpload);
    }

    let preparedData = routingData || null;
    let parsedExcelData = null;
    let uploadRoutingReason = '';
    let uploadResolution = null;
    if (autoClassify) {
      const mapping = loadProductFolderMapping_();
      if (!Object.keys(mapping.prefix).length) {
        throw new Error('Không tìm thấy mapping hợp lệ trong EXT!C:D.');
      }
      const destinationFolders = buildRoutingFolderIndex_(root);
      let productCodes = preparedData && Array.isArray(preparedData.productCodes)
        ? preparedData.productCodes
        : [];
      if (!productCodes.length && !isPdfUpload) {
        uploaded = root.createFile(Utilities.newBlob(bytes, uploadMimeType, name));
        parsedExcelData = readDrawingRoutingData_(uploaded.getId(), name, root.getId());
        if (parsedExcelData && parsedExcelData.temporaryId) {
          trashTemporaryConversion_(parsedExcelData.temporaryId);
        }
        productCodes = parsedExcelData && Array.isArray(parsedExcelData.productCodes)
          ? parsedExcelData.productCodes
          : [];
      }
      uploadResolution = resolveUniqueRoutingDestinationFolder_(
        productCodes,
        mapping,
        destinationFolders
      );
      if (!uploadResolution.ok) {
        if (uploadResolution.unmappedEntries && uploadResolution.unmappedEntries.length) {
          syncDrawingRoutingNotes_(
            ensureDatabaseSpreadsheet_(),
            selectedType,
            {
              id: uploaded ? uploaded.getId() : 'upload-' + Date.now(),
              name: name,
              url: uploaded ? uploaded.getUrl() : ''
            },
            uploadResolution.unmappedEntries,
            'Chưa phân loại (tải lên thất bại)',
            'Chưa có trên EXT!C:D · Giữ nguyên',
            new Date().toISOString()
          );
        }
        throw new Error('Không thể tự phân loại thư mục theo EXT!C:D: ' + uploadResolution.reason);
      }
      target = uploadResolution.target;
      if (uploadResolution.isOtherFolder || uploadResolution.partial) {
        uploadRoutingReason = uploadResolution.reason;
      }
      if (uploadResolution.partial) {
        preparedData = filterRoutingDataByMatchedCodes_(
          preparedData || parsedExcelData,
          uploadResolution.matchedCodes,
          selectedType
        );
      }
    }

    const existing = findDrawingFilesByKey_(target, name, {
      includeCopyFiles: selectedType === 'v2'
    });
    if (existing.length > 1) {
      throw new Error(
        'Thư mục đích có nhiều file cùng mã bản vẽ 13 ký tự đầu "' +
        getDrawingFileKey_(name) + '".'
      );
    }
    if (!uploaded) {
      uploaded = target.createFile(Utilities.newBlob(bytes, uploadMimeType, name));
    }
    const result = processIncomingDrawingVersion_(
      uploaded,
      target,
      null,
      preparedData,
      selectedType
    );
    if (result && result.skipped) {
      try {
        uploaded.setTrashed(true);
      } catch (trashError) {
        Logger.log('Không dọn được file upload trùng nội dung: ' + trashError.message);
      }
    } else if (uploadResolution) {
      syncDrawingRoutingNotes_(
        ensureDatabaseSpreadsheet_(),
        selectedType,
        { id: uploaded.getId(), name: uploaded.getName(), url: uploaded.getUrl() },
        uploadResolution.unmappedEntries || [],
        target.getName(),
        'Đã phân loại phần mã hợp lệ',
        new Date().toISOString()
      );
    }
    if (uploadRoutingReason && !result.skipped) {
      result.message = uploadRoutingReason + ' ' + result.message;
    }
    result.folderId = target.getId();
    result.folderName = target.getName();
    result.buildVersion = CONFIG.WEBAPP_BUILD_VERSION;
    return result;
  } catch (error) {
    if (uploaded) {
      try {
        const indexSheet = getCatalogIndexSheet_(
          ensureDatabaseSpreadsheet_(),
          selectedType
        );
        const committed = Boolean(target) && readIndexRows_(indexSheet).some(function (row) {
          return row[0] === uploaded.getId() && row[12] === target.getId();
        });
        if (!committed) uploaded.setTrashed(true);
      } catch (cleanupError) {
        Logger.log('Không thể dọn file upload sau lỗi: ' + cleanupError.message);
        throw new Error(error.message + ' (Không xác minh được rollback file upload.)');
      }
    }
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function updateDrawingVersion(fileId, targetFolderId, catalogType) {
  requireDrawingAccess_('editor');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('Hệ thống đang cập nhật dữ liệu khác. Thử lại sau.');
  try {
    assertIndexIsNotBuilding_();
    const selectedType = normalizeCatalogType_(catalogType);
    const root = DriveApp.getFolderById(getDriveFolderId_());
    const target = DriveApp.getFolderById(String(targetFolderId || ''));
    if (!isAllowedDrawingFolder_(target, root.getId())) {
      throw new Error('Thư mục cập nhật phải nằm trong thư mục Drive mới hoặc thư mục Other.');
    }
    if (target.getName() === CONFIG.OLDER_FOLDER_NAME) {
      throw new Error('Không thể chọn thư mục Older làm nơi chứa bản vẽ hiện hành.');
    }

    const incoming = DriveApp.getFileById(String(fileId || ''));
    if (!isSupportedDrawingFile_(incoming.getName(), incoming.getMimeType())) {
      throw new Error('Định dạng bản vẽ chưa được hỗ trợ: ' + incoming.getName());
    }
    return processIncomingDrawingVersion_(
      incoming,
      target,
      null,
      null,
      selectedType
    );
  } catch (error) {
    Logger.log('Lỗi updateDrawingVersion: ' + (error.stack || error.message || error));
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function assertIndexIsNotBuilding_() {
  if (PropertiesService.getScriptProperties().getProperty('BUILD_STATE')) {
    throw new Error('Đang quét chỉ mục. Hãy đợi quét xong rồi cập nhật bản vẽ.');
  }
}

function processIncomingDrawingVersion_(
  incoming,
  target,
  sharedIndexState,
  preparedIncomingData,
  catalogType
) {
  assertIndexIsNotBuilding_();
  const selectedType = sharedIndexState
    ? sharedIndexState.catalogType
    : normalizeCatalogType_(catalogType);
  if (selectedType !== 'v2' && isGoogleDriveCopyFileName_(incoming.getName())) {
    return {
      ok: true,
      skipped: true,
      unchanged: true,
      archived: false,
      version: '',
      message: 'Đã bỏ qua file bản sao "' + incoming.getName() +
        '"; file Copy of không được lập chỉ mục hoặc chuyển vào Older.'
    };
  }
  if (isPdfDrawingFile_(incoming.getName(), incoming.getMimeType()) &&
    (selectedType !== 'v2' || !preparedIncomingData)) {
    throw new Error('PDF phải được đọc OCR từ luồng phân loại V2 trước khi lưu chỉ mục.');
  }
  if (selectedType === 'cfcpcList' && !preparedIncomingData) {
    throw new Error(
      'CFCPCList phải được đọc qua Local API để lưu đủ dữ liệu và tiêu đề B:BJ.'
    );
  }
  const matches = findDrawingFilesByKey_(target, incoming.getName(), {
    includeCopyFiles: selectedType === 'v2'
  });
  let previousFile = null;
  matches.forEach(function (candidate) {
    if (candidate.getId() === incoming.getId()) return;
    if (previousFile) {
      throw new Error(
        'Có nhiều file cùng mã bản vẽ 13 ký tự đầu "' +
        getDrawingFileKey_(incoming.getName()) + '" trong thư mục đích.'
      );
    }
    previousFile = candidate;
  });

  const activeSheet = sharedIndexState
    ? sharedIndexState.sheet
    : getCatalogIndexSheet_(ensureDatabaseSpreadsheet_(), selectedType);
  if (selectedType === 'v2' && isPdfDrawingFile_(incoming.getName(), incoming.getMimeType())) {
    ensureCatalogDataHeaders_(activeSheet, 'v2');
    ensureCatalogDataHeaders_(getOlderDataSheet_('v2'), 'v2');
  }
  if (preparedIncomingData && preparedIncomingData.pdfOcrText) {
    ensurePdfOcrTextHeader_(activeSheet);
    ensurePdfOcrTextHeader_(getOlderDataSheet_(selectedType));
  }
  if (selectedType === 'cfcpcList' && preparedIncomingData) {
    if (!Array.isArray(preparedIncomingData.rawHeaders) ||
      preparedIncomingData.rawHeaders.length !== CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT) {
      throw new Error('Dữ liệu CFCPCList thiếu đủ 61 tiêu đề của vùng B:BJ.');
    }
    ensureCatalogDataHeaders_(
      activeSheet,
      selectedType,
      preparedIncomingData.rawHeaders
    );
    ensureCatalogDataHeaders_(
      getOlderDataSheet_(selectedType),
      selectedType,
      preparedIncomingData.rawHeaders
    );
  }
  const dataWidth = getIndexDataWidth_(activeSheet);
  const activeRows = (sharedIndexState
    ? sharedIndexState.activeRows
    : readIndexRows_(activeSheet)).map(function (row) {
      return normalizeIndexRow_(row, dataWidth);
    });
  const sameCurrent = activeRows.filter(function (row) {
    return row[0] === incoming.getId() && row[12] === target.getId();
  });
  if (sameCurrent.length && previousFile) {
    return finishInterruptedArchive_(
      incoming,
      previousFile,
      target,
      sameCurrent,
      activeRows,
      activeSheet,
      sharedIndexState,
      selectedType
    );
  }
  if (sameCurrent.length && preparedIncomingData) {
    if (!Array.isArray(preparedIncomingData.rows) ||
      !preparedIncomingData.rows.length) {
      throw new Error('Dữ liệu đọc lại không có dòng để cập nhật chỉ mục.');
    }
    const currentVersion = sameCurrent[0][15] || 'V1';
    const currentUpdatedAt = sameCurrent[0][14] || new Date().toISOString();
    const refreshedRows = preparedIncomingData.rows.map(function (row) {
      const normalized = row.slice(0, 14).concat(
        [currentUpdatedAt, currentVersion],
        row.slice(14)
      );
      normalized[12] = target.getId();
      normalized[13] = target.getName();
      return normalizeIndexRow_(normalized, dataWidth);
    });
    const retainedRows = activeRows.filter(function (row) {
      return !(String(row[0] || '') === incoming.getId() &&
        String(row[12] || '') === target.getId());
    });
    let indexCommitted = false;
    try {
      indexCommitted = true;
      replaceIndexRowsIncrementally_(
        activeSheet,
        activeRows,
        retainedRows,
        refreshedRows
      );
      markIndexDataChanged_();
    } catch (error) {
      if (indexCommitted) {
        try {
          replaceIndexRows_(activeSheet, activeRows);
        } catch (rollbackError) {
          throw new Error(
            (error.message || String(error)) +
            ' | Không khôi phục được chỉ mục sau lỗi cập nhật: ' +
            rollbackError.message
          );
        }
      }
      throw error;
    }
    if (sharedIndexState) {
      sharedIndexState.activeRows = retainedRows.concat(refreshedRows);
      sharedIndexState.versionRows = sharedIndexState.versionRows.filter(
        function (row) {
          return !(String(row[0] || '') === incoming.getId() &&
            String(row[12] || '') === target.getId());
        }
      ).concat(refreshedRows);
    }
    return {
      ok: true,
      version: currentVersion,
      archived: false,
      unchanged: false,
      message: 'Đã đọc lại bản vẽ và cập nhật ' + refreshedRows.length +
        ' dòng dữ liệu trong chỉ mục hiện hành (' + currentVersion + ').'
    };
  }
  if (sameCurrent.length) {
    return {
      ok: true,
      version: sameCurrent[0][15] || 'V1',
      archived: false,
      unchanged: true,
      message: 'Bản vẽ này đã được lập chỉ mục trong thư mục đã chọn.'
    };
  }

  const incomingData = preparedIncomingData
    ? {
      rows: preparedIncomingData.rows.map(function (row) {
        const normalized = row.slice(0, 14).concat([
          '',
          preparedIncomingData.revision.version
        ], row.slice(14));
        normalized[0] = incoming.getId();
        normalized[1] = incoming.getName();
        if (selectedType === 'cfcpcList') {
          normalized[11] = incoming.getUrl() + '#range=B' +
            normalized[3] + ':BJ' + normalized[3];
        } else if (isPdfDrawingFile_(incoming.getName(), incoming.getMimeType()) &&
          (!normalized[11] || String(normalized[11]).charAt(0) === '#')) {
          normalized[11] = incoming.getUrl() +
            (String(normalized[11] || '').charAt(0) === '#'
              ? normalized[11]
              : '#page=' + (normalized[3] || '1'));
        } else if (!normalized[11] || String(normalized[11]).charAt(0) === '#') {
          normalized[11] = incoming.getUrl() + String(normalized[11] || '');
        }
        normalized[12] = target.getId();
        normalized[13] = target.getName();
        return normalizeIndexRow_(normalized, dataWidth);
      }),
      revision: preparedIncomingData.revision,
      rawHeaders: preparedIncomingData.rawHeaders || [],
      pdfOcrText: preparedIncomingData.pdfOcrText || ''
    }
    : extractDriveFileData_(incoming, target);
  let previousRevision = null;
  let previousVersionNumber = 0;
  const historicalVersionNumber = sharedIndexState
    ? getMaxStoredDrawingVersionFromRows_(
      sharedIndexState.versionRows,
      target.getId(),
      incoming.getName()
    )
    : getMaxStoredDrawingVersion_(
      target.getId(),
      incoming.getName(),
      selectedType
    );
  let oldRows = [];
  let oldId = '';
  let duplicateCurrentRevision = false;
  if (previousFile) {
    oldId = previousFile.getId();
    oldRows = activeRows.filter(function (row) {
      return row[0] === oldId && row[12] === target.getId();
    });
    if (selectedType === 'v2' &&
      (isGoogleDriveCopyFileName_(incoming.getName()) ||
        isPdfDrawingFile_(incoming.getName(), incoming.getMimeType()))) {
      const incomingMd5 = getDriveFileMd5Checksum_(incoming.getId());
      const previousMd5 = getDriveFileMd5Checksum_(oldId);
      if (incomingMd5 && previousMd5 && incomingMd5 === previousMd5) {
        if (oldRows.length) {
          const currentPreviousVersion = 'V' + (oldRows.reduce(function (maximum, row) {
            return Math.max(maximum, parseVersionNumber_(row[15]));
          }, 0) || 1);
          return {
            ok: true,
            skipped: true,
            duplicateOfExisting: true,
            unchanged: true,
            archived: false,
            version: currentPreviousVersion,
            message: 'Bản vẽ "' + incoming.getName() +
              '" trùng nội dung với file hiện hành "' + previousFile.getName() +
              '" trong thư mục "' + target.getName() + '"; giữ nguyên ' +
              currentPreviousVersion + '.'
          };
        }
        if (incomingData.rows.length) {
          const backfillVersion = 'V' + Math.max(historicalVersionNumber, 1);
          const backfillUpdatedAt = new Date().toISOString();
          const previousUrl = previousFile.getUrl();
          const backfillRows = incomingData.rows.map(function (row) {
            const copy = row.slice();
            copy[0] = oldId;
            copy[1] = previousFile.getName();
            if (previousUrl) {
              const fragmentIndex = String(copy[11] || '').indexOf('#');
              copy[11] = previousUrl + (fragmentIndex === -1
                ? ''
                : String(copy[11] || '').slice(fragmentIndex));
            }
            copy[12] = target.getId();
            copy[13] = target.getName();
            copy[14] = backfillUpdatedAt;
            copy[15] = backfillVersion;
            return copy;
          });
          const backfillRetained = activeRows.filter(function (row) {
            return row[0] !== oldId;
          });
          let backfillCommitted = false;
          try {
            backfillCommitted = true;
            replaceIndexRowsIncrementally_(
              activeSheet,
              activeRows,
              backfillRetained,
              backfillRows
            );
            markIndexDataChanged_();
          } catch (error) {
            if (backfillCommitted) {
              try {
                replaceIndexRows_(activeSheet, activeRows);
              } catch (rollbackError) {
                throw new Error(
                  (error.message || String(error)) +
                  ' | Không khôi phục được chỉ mục sau lỗi bổ sung: ' +
                  rollbackError.message
                );
              }
            }
            throw error;
          }
          if (sharedIndexState) {
            sharedIndexState.activeRows = backfillRetained.concat(backfillRows);
            sharedIndexState.versionRows = sharedIndexState.versionRows.filter(function (row) {
              return !(String(row[12] || '') === target.getId() &&
                String(row[0] || '') === oldId);
            }).concat(backfillRows);
          }
          return {
            ok: true,
            skipped: true,
            duplicateOfExisting: true,
            unchanged: false,
            backfilled: true,
            archived: false,
            version: backfillVersion,
            message: 'File "' + previousFile.getName() + '" trong thư mục "' +
              target.getName() + '" trùng nội dung nhưng chưa có chỉ mục; đã bổ sung ' +
              backfillRows.length + ' dòng dữ liệu (' + backfillVersion + ').'
          };
        }
      }
    }
    if (oldRows.length) {
      previousRevision = sharedIndexState &&
        sharedIndexState.revisionByFileId[oldId];
      if (!previousRevision) {
        previousRevision = readDrawingRevisionInfoForFile_(previousFile);
        if (sharedIndexState) {
          sharedIndexState.revisionByFileId[oldId] = previousRevision;
        }
      }
    } else {
      if (isPdfDrawingFile_(previousFile.getName(), previousFile.getMimeType())) {
        throw new Error(
          'Bản PDF cùng mã trong thư mục đích chưa có dòng chỉ mục; ' +
          'không thể lưu version mới một cách an toàn.'
        );
      }
      const previousData = extractDriveFileData_(previousFile, target);
      previousRevision = previousData.revision;
      oldRows = previousData.rows;
    }

    const incomingRevision = incomingData.revision;
    duplicateCurrentRevision = (previousRevision.revisions || []).some(function (item) {
      return item.revision === incomingRevision.revision &&
        item.date === incomingRevision.date;
    });

    if (!oldRows.length) {
      throw new Error('Không đọc được dữ liệu bản vẽ cũ; không thể thay thế an toàn.');
    }
    oldRows = oldRows.map(normalizeIndexRow_);
    previousVersionNumber = oldRows.reduce(function (maximum, row) {
      return Math.max(maximum, parseVersionNumber_(row[15]));
    }, 0) || 1;
    oldRows.forEach(function (row) {
      row[15] = 'V' + previousVersionNumber;
    });
  }

  const incomingRevision = incomingData.revision;
  if (incomingRevision.revision &&
    (duplicateCurrentRevision || hasArchivedDrawingRevision_(
      incoming.getId(),
      incoming.getName(),
      incomingRevision,
      sharedIndexState && sharedIndexState.archivedRevisionCache,
      selectedType
    ))) {
    throw new Error(
      'Bản vẽ bị trùng: phiên bản ' + incomingRevision.revision +
      ' ngày ' + incomingRevision.date + ' đã được tạo trước cho file "' +
      incoming.getName() + '".'
    );
  }

  const incomingUpdatedAt = new Date().toISOString();
  const nextVersion = 'V' + Math.max(
    historicalVersionNumber + 1,
    previousFile ? previousVersionNumber + 1 : 1
  );
  const newRows = incomingData.rows.map(function (row) {
    row[14] = incomingUpdatedAt;
    row[15] = nextVersion;
    return row;
  });
  if (!newRows.length) throw new Error('File mới không có dữ liệu bản vẽ đọc được.');

  const incomingParents = getFileParents_(incoming);
  const oldParents = previousFile ? getFileParents_(previousFile) : [];
  const retained = activeRows.filter(function (row) {
    return (!oldId || row[0] !== oldId) && row[0] !== incoming.getId() &&
      !(row[12] === target.getId() && row[1] === incoming.getName());
  });
  const olderRowsAdded = [];
  let indexCommitted = false;
  let incomingMoveAttempted = false;
  let oldMoveAttempted = false;
  const olderFolder = previousFile ? getOrCreateOlderFolder_() : null;

  try {
    if (!fileHasParent_(incoming, target.getId())) {
      incomingMoveAttempted = true;
      incoming.moveTo(target);
    }
    indexCommitted = true;
    replaceIndexRowsIncrementally_(
      activeSheet,
      activeRows,
      retained,
      newRows
    );
    if (oldRows.length) {
      const appended = appendOlderRows_(oldRows, selectedType);
      appended.forEach(function (row) { olderRowsAdded.push(row); });
    }
    if (previousFile) {
      oldMoveAttempted = true;
      previousFile.moveTo(olderFolder);
    }
    markIndexDataChanged_();
    if (sharedIndexState) {
      sharedIndexState.activeRows = retained.concat(newRows);
      sharedIndexState.versionRows = sharedIndexState.versionRows.filter(function (row) {
        return !(String(row[12] || '') === target.getId() &&
          (String(row[0] || '') === incoming.getId() ||
            (oldId && String(row[0] || '') === oldId)));
      }).concat(oldRows, newRows);
      if (previousFile && previousRevision) {
        rememberArchivedDrawingRevision_(
          sharedIndexState.archivedRevisionCache,
          getDrawingFileKey_(incoming.getName()),
          previousRevision
        );
      }
    }
    return {
      ok: true,
      version: nextVersion,
      archived: Boolean(previousFile),
      message: previousFile
        ? 'Đã cập nhật ' + incoming.getName() + ' lên ' + nextVersion +
        '; bản cũ đã lưu vào Older và bản mới đã cập nhật chỉ mục hiện hành.'
        : 'Đã thêm ' + incoming.getName() + ' với phiên bản ' + nextVersion +
        '; dữ liệu bản vẽ đã được đọc và lưu vào chỉ mục hiện hành.'
    };
  } catch (error) {
    const rollbackErrors = [];
    if (oldMoveAttempted && previousFile) {
      try {
        restoreFileParents_(previousFile, oldParents, target);
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục file cũ: ' + rollbackError.message);
      }
    }
    if (indexCommitted) {
      try {
        replaceIndexRows_(activeSheet, activeRows);
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục chỉ mục: ' + rollbackError.message);
      }
    }
    if (olderRowsAdded.length) {
      try {
        removeOlderRows_(olderRowsAdded, selectedType);
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục dữ liệu Older: ' + rollbackError.message);
      }
    }
    if (incomingMoveAttempted) {
      try {
        restoreFileParents_(incoming, incomingParents, null);
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục file mới: ' + rollbackError.message);
      }
    }
    Logger.log('Lỗi cập nhật version: ' + (error.stack || error.message || error));
    if (rollbackErrors.length) {
      throw new Error((error.message || String(error)) +
        ' | Rollback chưa hoàn chỉnh: ' + rollbackErrors.join('; '));
    }
    throw error;
  }
}

function finishInterruptedArchive_(
  incoming,
  previousFile,
  target,
  currentRows,
  activeRows,
  activeSheet,
  sharedIndexState,
  catalogType
) {
  const selectedType = normalizeCatalogType_(catalogType);
  const activeOldRows = activeRows.filter(function (row) {
    return row[0] === previousFile.getId() && row[12] === target.getId();
  });
  const olderExistingRows = readOlderRowsForFile_(
    previousFile.getId(),
    target.getId(),
    selectedType
  );
  let oldRows = activeOldRows.length ? activeOldRows : olderExistingRows;
  if (!oldRows.length &&
    isPdfDrawingFile_(previousFile.getName(), previousFile.getMimeType())) {
    throw new Error('Không thể phục hồi archive: bản PDF cũ chưa có dữ liệu chỉ mục.');
  }
  if (!oldRows.length) oldRows = extractDriveFileRecords_(previousFile, target);
  if (!oldRows.length) {
    throw new Error('Không đọc được dữ liệu bản vẽ cũ; không thể hoàn tất archive an toàn.');
  }

  const incomingRevision = readDrawingRevisionInfoForFile_(incoming);
  const previousRevision = readDrawingRevisionInfoForFile_(previousFile);
  if (incomingRevision.revision &&
    (previousRevision.revisions || []).some(function (item) {
      return item.revision === incomingRevision.revision &&
        item.date === incomingRevision.date;
    })) {
    throw new Error(
      'Bản vẽ bị trùng: phiên bản ' + incomingRevision.revision +
      ' ngày ' + incomingRevision.date + ' đã được tạo trước cho file "' +
      incoming.getName() + '".'
    );
  }

  const oldVersionNumber = oldRows.reduce(function (maximum, row) {
    return Math.max(maximum, parseVersionNumber_(row[15]));
  }, 0) || 1;
  const oldVersion = 'V' + oldVersionNumber;
  oldRows = oldRows.map(function (row) {
    const normalized = normalizeIndexRow_(row);
    normalized[15] = oldVersion;
    return normalized;
  });

  const drawingKey = getDrawingFileKey_(incoming.getName());
  const versionRows = sharedIndexState
    ? sharedIndexState.versionRows
    : readVersionRows_(selectedType);
  const historicalVersionNumber = versionRows.reduce(function (maximum, row) {
    if (String(row[12] || '') !== target.getId() ||
      String(row[0] || '') === incoming.getId() ||
      getDrawingFileKey_(row[1]) !== drawingKey) {
      return maximum;
    }
    return Math.max(maximum, parseVersionNumber_(row[15]));
  }, 0);
  const indexedIncomingVersion = currentRows.reduce(function (maximum, row) {
    return Math.max(maximum, parseVersionNumber_(row[15]));
  }, 0);
  const nextVersion = 'V' + Math.max(
    indexedIncomingVersion,
    historicalVersionNumber + 1,
    oldVersionNumber + 1
  );
  const priorIncomingVersions = currentRows.map(function (row) {
    return row[15];
  });
  const oldParents = getFileParents_(previousFile);
  const addedRows = appendOlderRows_(oldRows, selectedType);
  let incomingVersionUpdateAttempted = false;
  try {
    incomingVersionUpdateAttempted = true;
    currentRows.forEach(function (row) {
      row[15] = nextVersion;
    });
    activeSheet.getRange(2, 16, activeRows.length, 1)
      .setValues(activeRows.map(function (row) { return [row[15]]; }));
    previousFile.moveTo(getOrCreateOlderFolder_());
  } catch (error) {
    const rollbackErrors = [];
    try {
      restoreFileParents_(previousFile, oldParents, target);
    } catch (rollbackError) {
      rollbackErrors.push('khôi phục file cũ: ' + rollbackError.message);
    }
    if (addedRows.length) {
      try {
        removeOlderRows_(addedRows, selectedType);
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục dữ liệu Older: ' + rollbackError.message);
      }
    }
    if (incomingVersionUpdateAttempted) {
      try {
        currentRows.forEach(function (row, index) {
          row[15] = priorIncomingVersions[index];
        });
        activeSheet.getRange(2, 16, activeRows.length, 1)
          .setValues(activeRows.map(function (row) { return [row[15]]; }));
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục version của bản mới: ' + rollbackError.message);
      }
    }
    if (rollbackErrors.length) {
      throw new Error((error.message || String(error)) +
        ' | Rollback chưa hoàn chỉnh: ' + rollbackErrors.join('; '));
    }
    throw new Error('Không thể hoàn tất chuyển bản cũ vào Older: ' + error.message);
  }
  markIndexDataChanged_();
  return {
    ok: true,
    version: nextVersion,
    archived: true,
    recovered: true,
    message: 'Đã hoàn tất lưu bản cũ vào Older; chỉ mục bản mới vẫn ở ' +
      nextVersion + '.'
  };
}

function readOlderRowsForFile_(fileId, folderId, catalogType) {
  const sheet = getOlderDataSheet_(catalogType);
  if (sheet.getLastRow() < 2) return [];
  return sheet.getRange(
    2,
    1,
    sheet.getLastRow() - 1,
    getIndexDataWidth_(sheet)
  ).getDisplayValues().filter(function (row) {
    return String(row[0] || '') === String(fileId) &&
      String(row[12] || '') === String(folderId);
  });
}

function replaceIndexRowsIncrementally_(sheet, previousRows, retainedRows, addedRows) {
  const retainedSet = new Set(retainedRows);
  const deleteRows = [];
  previousRows.forEach(function (row, index) {
    if (!retainedSet.has(row)) deleteRows.push(index + 2);
  });
  if (addedRows.length) {
    writeRowsInBatches_(
      sheet,
      addedRows,
      sheet.getLastRow() + 1,
      getIndexDataWidth_(sheet)
    );
  } else if (deleteRows.length >=
    Math.max(0, sheet.getMaxRows() - Math.max(1, sheet.getFrozenRows()))) {
    replaceIndexRows_(sheet, retainedRows);
    return;
  }
  deleteRows.sort(function (a, b) { return b - a; });
  let cursor = 0;
  while (cursor < deleteRows.length) {
    let end = deleteRows[cursor];
    let start = end;
    cursor += 1;
    while (cursor < deleteRows.length && deleteRows[cursor] === start - 1) {
      start = deleteRows[cursor];
      cursor += 1;
    }
    sheet.deleteRows(start, end - start + 1);
  }
}

function markIndexDataChanged_() {
  PropertiesService.getScriptProperties().setProperty(
    'INDEX_DATA_VERSION',
    String(Date.now()) + '_' + Utilities.getUuid()
  );
}

function repairLatestDrawingVersions(catalogType) {
  requireDrawingAccess_('admin');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Hệ thống đang cập nhật dữ liệu khác. Hãy thử lại sau.');
  }

  try {
    assertIndexIsNotBuilding_();
    const selectedType = normalizeCatalogType_(catalogType);
    const sheet = getCatalogIndexSheet_(
      ensureDatabaseSpreadsheet_(),
      selectedType
    );
    const activeRows = readIndexRows_(sheet);
    const olderRows = readOlderIndexRowsWithRetry_(selectedType);
    const audit = analyzeLatestDrawingVersions_(activeRows, olderRows);
    let updatedDrawings = 0;
    let updatedRows = 0;
    audit.findings.forEach(function (finding) {
      finding.indexes.forEach(function (index) {
        activeRows[index][15] = finding.expectedVersion;
      });
      updatedDrawings += 1;
      updatedRows += finding.indexes.length;
    });

    if (!updatedDrawings) {
      const result = {
        ok: true,
        updatedDrawings: 0,
        updatedRows: 0,
        ambiguous: audit.ambiguous,
        unverifiable: audit.unverifiable,
        message: audit.ambiguous.length
          ? 'Không tự sửa các mã có nhiều file hiện hành để tránh cập nhật nhầm: ' +
          audit.ambiguous.join(', ')
          : audit.unverifiable
            ? 'Không phát hiện sai lệch trong dữ liệu đối chiếu được; ' +
            audit.unverifiable + ' mã chưa có dữ liệu Older để xác minh.'
            : 'Version của các bản vẽ hiện hành đã khớp với lịch sử Older.'
      };
      Logger.log(result.message);
      return result;
    }

    sheet.getRange(2, 1, activeRows.length, getIndexDataWidth_(sheet))
      .setValues(activeRows);
    markIndexDataChanged_();
    const result = {
      ok: true,
      updatedDrawings: updatedDrawings,
      updatedRows: updatedRows,
      ambiguous: audit.ambiguous,
      unverifiable: audit.unverifiable,
      message: 'Đã sửa version cho ' + updatedDrawings + ' bản vẽ (' +
        updatedRows + ' dòng dữ liệu).' +
        (audit.ambiguous.length
          ? ' Bỏ qua các mã có nhiều file hiện hành: ' + audit.ambiguous.join(', ')
          : '') +
        (audit.unverifiable
          ? ' Không xác minh được ' + audit.unverifiable + ' mã vì thiếu dữ liệu Older.'
          : '')
    };
    Logger.log(result.message);
    return result;
  } catch (error) {
    Logger.log(
      'Lỗi repairLatestDrawingVersions: ' +
      (error.stack || error.message || error)
    );
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function auditLatestDrawingVersions(catalogType) {
  requireDrawingAccess_('admin');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Hệ thống đang cập nhật dữ liệu khác. Hãy thử lại sau.');
  }

  try {
    assertIndexIsNotBuilding_();
    const selectedType = normalizeCatalogType_(catalogType);
    const activeRows = readIndexRows_(
      getCatalogIndexSheet_(ensureDatabaseSpreadsheet_(), selectedType)
    );
    const olderRows = readOlderIndexRowsWithRetry_(selectedType);
    const audit = analyzeLatestDrawingVersions_(activeRows, olderRows);
    return {
      ok: true,
      checkedDrawings: audit.checkedDrawings,
      unverifiable: audit.unverifiable,
      findings: audit.findings.map(function (finding) {
        return {
          drawingKey: finding.drawingKey,
          fileName: finding.fileName,
          folderName: finding.folderName,
          currentVersion: finding.currentVersion,
          expectedVersion: finding.expectedVersion
        };
      }),
      ambiguous: audit.ambiguous
    };
  } finally {
    lock.releaseLock();
  }
}

function analyzeLatestDrawingVersions_(activeRows, olderRows) {
  const olderVersionsByDrawing = Object.create(null);
  olderRows.forEach(function (row) {
    const key = String(row[12] || '') + '\u001f' + getDrawingFileKey_(row[1]);
    if (!olderVersionsByDrawing[key]) olderVersionsByDrawing[key] = [];
    olderVersionsByDrawing[key].push({
      fileId: String(row[0] || ''),
      version: parseVersionNumber_(row[15])
    });
  });

  const currentGroups = Object.create(null);
  activeRows.forEach(function (row, index) {
    const drawingKey = getDrawingFileKey_(row[1]);
    if (!row[0] || !drawingKey) return;
    const key = String(row[12] || '') + '\u001f' + drawingKey;
    if (!currentGroups[key]) {
      currentGroups[key] = {
        drawingKey: drawingKey,
        fileName: String(row[1] || ''),
        folderId: String(row[12] || ''),
        folderName: String(row[13] || ''),
        fileIds: Object.create(null),
        indexes: [],
        currentMax: 0
      };
    }
    const group = currentGroups[key];
    group.fileIds[String(row[0])] = true;
    group.indexes.push(index);
    group.currentMax = Math.max(group.currentMax, parseVersionNumber_(row[15]));
  });

  const findings = [];
  const ambiguous = [];
  let checkedDrawings = 0;
  let unverifiable = 0;
  Object.keys(currentGroups).forEach(function (key) {
    const group = currentGroups[key];
    const fileIds = Object.keys(group.fileIds);
    if (fileIds.length !== 1) {
      ambiguous.push(group.drawingKey + ' · ' + group.folderName);
      return;
    }
    const olderMax = (olderVersionsByDrawing[key] || []).reduce(
      function (maximum, item) {
        return item.fileId === fileIds[0]
          ? maximum
          : Math.max(maximum, item.version);
      },
      0
    );
    if (!olderMax) {
      unverifiable += 1;
      return;
    }
    checkedDrawings += 1;
    if (group.currentMax <= olderMax) {
      findings.push({
        drawingKey: group.drawingKey,
        fileName: group.fileName,
        folderId: group.folderId,
        folderName: group.folderName,
        currentVersion: group.currentMax ? 'V' + group.currentMax : 'Chưa có version',
        expectedVersion: 'V' + (olderMax + 1),
        indexes: group.indexes
      });
    }
  });
  return {
    checkedDrawings: checkedDrawings,
    unverifiable: unverifiable,
    findings: findings,
    ambiguous: ambiguous
  };
}

function deleteDrawingVersion(folderId, fileName, version, fileId, catalogType) {
  requireDrawingAccess_('admin');
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Hệ thống đang cập nhật dữ liệu khác. Hãy thử lại sau.');
  }

  const trashedFiles = [];
  let activeRewriteAttempted = false;
  let olderRewriteAttempted = false;
  let activeRows = [];
  let olderRows = [];
  let activeSheet;
  let olderSheet;
  try {
    assertIndexIsNotBuilding_();
    const selectedType = normalizeCatalogType_(catalogType);
    const selectedFolderId = String(folderId || '').trim();
    const drawingKey = getDrawingFileKey_(fileName);
    const selectedVersion = String(version || '').trim().toUpperCase();
    const selectedFileId = String(fileId || '').trim();
    if (!selectedFolderId || !drawingKey ||
      !/^V\d+$/.test(selectedVersion) || !selectedFileId) {
      throw new Error('Chọn đúng bản vẽ, version và file cần xóa.');
    }
    const targetFolder = DriveApp.getFolderById(selectedFolderId);
    const driveRootId = getDriveFolderId_();
    if (selectedFolderId !== driveRootId &&
      !isAllowedDrawingFolder_(targetFolder, driveRootId)) {
      throw new Error('Thư mục bản vẽ không nằm trong thư mục Drive đã cấu hình.');
    }

    activeSheet = getCatalogIndexSheet_(
      ensureDatabaseSpreadsheet_(),
      selectedType
    );
    olderSheet = getOlderDataSheet_(selectedType);
    activeRows = readIndexRows_(activeSheet);
    olderRows = readIndexRows_(olderSheet);
    const belongsToSelectedFile = function (row) {
      return String(row[12] || '') === selectedFolderId &&
        getDrawingFileKey_(row[1]) === drawingKey &&
        String(row[0] || '') === selectedFileId;
    };
    const activeRemoved = activeRows.filter(belongsToSelectedFile);
    const olderRemoved = olderRows.filter(belongsToSelectedFile);
    if (!activeRemoved.length && !olderRemoved.length) {
      throw new Error('Không tìm thấy version đã chọn trong chỉ mục; hãy tải lại danh sách version.');
    }
    const selectedVersionExists = activeRemoved.concat(olderRemoved).some(function (row) {
      return String(row[15] || '').trim().toUpperCase() === selectedVersion;
    });
    if (!selectedVersionExists) {
      throw new Error('Version đã chọn không còn khớp với dữ liệu hiện tại; hãy tải lại danh sách.');
    }

    const file = DriveApp.getFileById(selectedFileId);
    const supportedFile = isSupportedDrawingFile_(file.getName(), file.getMimeType()) ||
      (selectedType === 'v2' &&
        isPdfDrawingFile_(file.getName(), file.getMimeType()));
    if (!supportedFile ||
      getDrawingFileKey_(file.getName()) !== drawingKey) {
      throw new Error('File nguồn không khớp mã bản vẽ đã chọn.');
    }
    if (!file.isTrashed()) {
      file.setTrashed(true);
      trashedFiles.push(file);
    }

    activeRewriteAttempted = true;
    replaceIndexRows_(activeSheet, activeRows.filter(function (row) {
      return !belongsToSelectedFile(row);
    }));
    olderRewriteAttempted = true;
    replaceIndexRows_(olderSheet, olderRows.filter(function (row) {
      return !belongsToSelectedFile(row);
    }));
    syncDrawingRoutingNotes_(
      ensureDatabaseSpreadsheet_(),
      selectedType,
      { id: selectedFileId, name: file.getName(), url: '' },
      [],
      '',
      '',
      ''
    );
    markIndexDataChanged_();
    return {
      ok: true,
      drawingKey: drawingKey,
      version: selectedVersion,
      fileName: file.getName(),
      trashedFiles: trashedFiles.length,
      removedActiveRows: activeRemoved.length,
      removedOlderRows: olderRemoved.length,
      message: 'Đã xóa ' + file.getName() + ' (' + selectedVersion + '): ' +
        (trashedFiles.length ? 'file đã chuyển vào thùng rác; ' : 'file đã ở trong thùng rác; ') +
        (activeRemoved.length + olderRemoved.length) +
        ' dòng dữ liệu đã đọc của file này đã được xóa khỏi chỉ mục hiện tại và Older.'
    };
  } catch (error) {
    const rollbackErrors = [];
    if (activeRewriteAttempted) {
      try {
        replaceIndexRows_(activeSheet, activeRows);
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục chỉ mục hiện tại: ' + rollbackError.message);
      }
    }
    if (olderRewriteAttempted) {
      try {
        replaceIndexRows_(olderSheet, olderRows);
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục chỉ mục Older: ' + rollbackError.message);
      }
    }
    trashedFiles.forEach(function (file) {
      try {
        file.setTrashed(false);
      } catch (rollbackError) {
        rollbackErrors.push('khôi phục file ' + file.getName() + ': ' + rollbackError.message);
      }
    });
    Logger.log(
      'Lỗi deleteDrawingVersion: ' +
      (error.stack || error.message || error)
    );
    if (rollbackErrors.length) {
      throw new Error((error.message || String(error)) +
        ' | Khôi phục chưa hoàn chỉnh: ' + rollbackErrors.join('; '));
    }
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function getFileParents_(file) {
  const parents = [];
  const iterator = file.getParents();
  while (iterator.hasNext()) parents.push(iterator.next());
  return parents;
}

function restoreFileParents_(file, parents, fallbackFolder) {
  if (parents && parents.length) {
    file.moveTo(parents[0]);
  } else if (fallbackFolder) {
    file.moveTo(fallbackFolder);
  } else {
    throw new Error('Không còn thư mục cha ban đầu để khôi phục.');
  }
}

function folderIsWithinRoot_(folder, rootId) {
  const pending = [folder];
  const visited = Object.create(null);
  while (pending.length) {
    const current = pending.pop();
    if (current.getId() === rootId) return true;
    if (visited[current.getId()]) continue;
    visited[current.getId()] = true;
    const parents = current.getParents();
    while (parents.hasNext()) pending.push(parents.next());
  }
  return false;
}

function extractDriveFileRecords_(file, folder) {
  return extractDriveFileData_(file, folder).rows;
}

function extractDriveFileData_(file, folder) {
  const source = openDrawingSpreadsheet_(file);
  try {
    const sheets = source.spreadsheet.getSheets();
    const revision = getDrawingRevisionInfo_(sheets[0]);
    const rows = extractFileRecords_(source.spreadsheet, {
      id: file.getId(),
      name: file.getName(),
      url: file.getUrl(),
      folderId: folder.getId(),
      folderName: folder.getName()
    });
    return {
      rows: rows.map(function (row) {
        return row.slice(0, 14).concat([
          file.getLastUpdated().toISOString(),
          revision.version
        ], row.slice(14));
      }),
      revision: revision
    };
  } finally {
    if (source.temporaryId) DriveApp.getFileById(source.temporaryId).setTrashed(true);
  }
}

function readDrawingRevisionInfoForFile_(file) {
  if (isPdfDrawingFile_(file.getName(), file.getMimeType())) {
    return { revision: '', date: '', version: 'V1', revisions: [] };
  }
  const cache = CacheService.getScriptCache();
  const cacheKey = getDrawingRevisionCacheKey_(file);
  const cached = cache.get(cacheKey);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (error) {
      cache.remove(cacheKey);
      Logger.log('Cache revision không hợp lệ cho ' + file.getName() + ': ' + error.message);
    }
  }

  const source = openDrawingSpreadsheet_(file);
  try {
    const revision = getDrawingRevisionInfo_(source.spreadsheet.getSheets()[0]);
    cacheDrawingRevisionInfo_(file, revision);
    return revision;
  } finally {
    if (source.temporaryId) DriveApp.getFileById(source.temporaryId).setTrashed(true);
  }
}

function getDrawingRevisionCacheKey_(file) {
  return 'drawing_revision_' + file.getId() + '_' +
    file.getLastUpdated().getTime();
}

function cacheDrawingRevisionInfo_(file, revision) {
  try {
    CacheService.getScriptCache().put(
      getDrawingRevisionCacheKey_(file),
      JSON.stringify(revision),
      CONFIG.SEARCH_CACHE_TTL_SECONDS
    );
  } catch (error) {
    Logger.log('Không lưu được cache revision cho ' + file.getName() + ': ' + error.message);
  }
}

function getDrawingRevisionInfo_(sheet) {
  if (!sheet || sheet.getLastRow() < 5 || sheet.getLastColumn() < 10) {
    return { revision: '', date: '', version: 'V1', revisions: [] };
  }

  const values = sheet.getRange(5, 8, 3, 3).getValues();
  const revisions = [];
  const seen = Object.create(null);
  values.forEach(function (row, index) {
    const revision = String(row[0] || '').normalize('NFKC').trim().toUpperCase();
    const date = normalizeDrawingRevisionDate_(row[2]);
    if (!/^[A-Z]+$/.test(revision) || !date) return;
    const key = revision + '\u001f' + date;
    if (seen[key]) return;
    seen[key] = true;
    revisions.push({ revision: revision, date: date, row: index });
  });

  revisions.sort(function (left, right) { return left.row - right.row; });
  if (!revisions.length) {
    return { revision: '', date: '', version: 'V1', revisions: [] };
  }
  const history = revisions.map(function (item, index) {
    return {
      revision: item.revision,
      date: item.date,
      version: 'V' + (index + 1)
    };
  });
  let latest = history[0];
  history.slice(1).forEach(function (item) {
    if (item.date > latest.date ||
      (item.date === latest.date &&
        Number(item.version.slice(1)) > Number(latest.version.slice(1)))) {
      latest = item;
    }
  });
  return {
    revision: latest.revision,
    date: latest.date,
    version: latest.version,
    revisions: history
  };
}

function normalizeDrawingRevisionDate_(value) {
  if (value instanceof Date && !isNaN(value.getTime())) {
    return Utilities.formatDate(
      value,
      Session.getScriptTimeZone(),
      'yyyy-MM-dd'
    );
  }
  const text = String(value || '').trim();
  const match = /^(\d{4})[./-](\d{1,2})[./-](\d{1,2})$/.exec(text);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day) {
      return year + '-' + String(month).padStart(2, '0') + '-' +
        String(day).padStart(2, '0');
    }
    return '';
  }
  const parsed = new Date(text);
  return isNaN(parsed.getTime())
    ? ''
    : Utilities.formatDate(parsed, Session.getScriptTimeZone(), 'yyyy-MM-dd');
}

function ensureCatalogStorageSheets_(database) {
  renameLegacyDatabaseSheet_(
    database,
    CONFIG.LEGACY_ROUTING_MANIFEST_SHEET_NAME,
    CONFIG.ROUTING_MANIFEST_SHEET_NAMES.buzai
  );
  renameLegacyDatabaseSheet_(
    database,
    CONFIG.LEGACY_ACTIVE_INDEX_SHEET_NAME,
    CONFIG.ACTIVE_INDEX_SHEET_NAME
  );
  ensureCurrentIndexSheet_();
  Object.keys(CONFIG.CATALOG_INDEX_SHEET_NAMES).forEach(function (routingType) {
    getCatalogIndexSheet_(database, routingType);
    ensureRoutingManifestSheet_(
      database,
      CONFIG.ROUTING_MANIFEST_SHEET_NAMES[routingType]
    );
    getOlderDataSheet_(routingType);
  });
  ensureRoutingNoteSheet_(database);
}

function normalizeCatalogType_(catalogType) {
  const selectedType = String(catalogType || 'buzai').trim();
  if (!Object.prototype.hasOwnProperty.call(
    CONFIG.CATALOG_INDEX_SHEET_NAMES,
    selectedType
  )) {
    throw new Error('Danh mục bản vẽ không hợp lệ.');
  }
  return selectedType;
}

function renameLegacyDatabaseSheet_(database, legacyName, currentName) {
  const legacySheet = getSheetByName_(database, legacyName);
  if (!legacySheet) return;
  const currentSheet = getSheetByName_(database, currentName);
  if (currentSheet && currentSheet.getSheetId() !== legacySheet.getSheetId()) {
    throw new Error(
      'Không thể đổi tên tab "' + legacyName + '" thành "' + currentName +
      '" vì tab đích đã tồn tại. Hãy kiểm tra hai tab trong spreadsheet.'
    );
  }
  if (legacySheet.getName() !== currentName) legacySheet.setName(currentName);
}

function getCatalogIndexSheet_(database, routingType) {
  if (!Object.prototype.hasOwnProperty.call(
    CONFIG.CATALOG_INDEX_SHEET_NAMES,
    routingType
  )) {
    throw new Error('Loại chỉ mục không hợp lệ.');
  }
  if (routingType === 'buzai') return ensureCurrentIndexSheet_();

  const sheet = getOrCreateOperationalSheet_(
    database,
    CONFIG.CATALOG_INDEX_SHEET_NAMES[routingType],
    CONFIG.DATA_HEADERS.length
  );
  if (sheet.getLastRow() === 0) {
    if (routingType === 'v2') {
      ensureCatalogDataHeaders_(sheet, 'v2');
    } else {
      sheet.getRange(1, 1, 1, CONFIG.DATA_HEADERS.length)
        .setValues([CONFIG.DATA_HEADERS]);
    }
    return sheet;
  }

  const headers = sheet.getRange(
    1,
    1,
    1,
    Math.max(sheet.getLastColumn(), CONFIG.DATA_HEADERS.length)
  ).getDisplayValues()[0].slice(0, CONFIG.DATA_HEADERS.length);
  if (!isCompatibleIndexHeader_(headers)) {
    throw new Error(
      'Tiêu đề tab "' + CONFIG.CATALOG_INDEX_SHEET_NAMES[routingType] +
      '" không khớp schema dữ liệu. Không ghi đè để bảo vệ dữ liệu.'
    );
  }
  ensureIndexHeaders_(sheet);
  if (routingType === 'v2') {
    ensureCatalogDataHeaders_(sheet, 'v2');
  }
  return sheet;
}

function ensureRoutingManifestSheet_(database, name) {
  const sheet = getOrCreateOperationalSheet_(
    database,
    name,
    CONFIG.ROUTING_MANIFEST_HEADERS.length
  );
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, CONFIG.ROUTING_MANIFEST_HEADERS.length)
      .setValues([CONFIG.ROUTING_MANIFEST_HEADERS]);
  } else {
    const headers = sheet.getRange(
      1,
      1,
      1,
      CONFIG.ROUTING_MANIFEST_HEADERS.length
    ).getDisplayValues()[0];
    if (headers.join('|') !== CONFIG.ROUTING_MANIFEST_HEADERS.join('|')) {
      throw new Error(
        'Tiêu đề tab "' + name +
        '" không khớp schema manifest. Không ghi đè để bảo vệ dữ liệu.'
      );
    }
  }
  sheet.setFrozenRows(1);
  return sheet;
}

function ensureCurrentIndexSheet_() {
  const properties = PropertiesService.getScriptProperties();
  const database = ensureDatabaseSpreadsheet_();
  const activeId = Number(properties.getProperty('ACTIVE_INDEX_SHEET_ID'));
  let active = activeId ? getSheetById_(database, activeId) : null;
  if (!active) {
    active = getOrCreateOperationalSheet_(
      database,
      CONFIG.ACTIVE_INDEX_SHEET_NAME,
      CONFIG.DATA_HEADERS.length
    );
    active.clearContents();
    active.getRange(1, 1, 1, CONFIG.DATA_HEADERS.length).setValues([CONFIG.DATA_HEADERS]);
    properties.setProperty('ACTIVE_INDEX_SHEET_ID', String(active.getSheetId()));
    return active;
  }
  let activeNamedSheet = getSheetByName_(database, CONFIG.ACTIVE_INDEX_SHEET_NAME);
  if (active.getName() !== CONFIG.ACTIVE_INDEX_SHEET_NAME) {
    if (activeNamedSheet && activeNamedSheet.getSheetId() !== active.getSheetId()) {
      if (active.getName() === CONFIG.STAGING_INDEX_SHEET_NAME) {
        const recoveryName = 'Index_swap_recovery_' + Date.now();
        activeNamedSheet.setName(recoveryName);
        active.setName(CONFIG.ACTIVE_INDEX_SHEET_NAME);
        activeNamedSheet.setName(CONFIG.STAGING_INDEX_SHEET_NAME);
      } else if (active.getName().indexOf('Index_swap_') === 0) {
        activeNamedSheet.setName(CONFIG.STAGING_INDEX_SHEET_NAME);
        active.setName(CONFIG.ACTIVE_INDEX_SHEET_NAME);
      } else {
        throw new Error(
          'Không thể đặt tên cố định cho chỉ mục: đã có tab "' +
          CONFIG.ACTIVE_INDEX_SHEET_NAME + '" khác trong bảng dữ liệu.'
        );
      }
      activeNamedSheet = getSheetByName_(database, CONFIG.ACTIVE_INDEX_SHEET_NAME);
    }
    if (active.getName() !== CONFIG.ACTIVE_INDEX_SHEET_NAME) {
      active.setName(CONFIG.ACTIVE_INDEX_SHEET_NAME);
    }
  }
  const headers = active.getRange(1, 1, 1, Math.max(
    active.getLastColumn(),
    CONFIG.DATA_HEADERS.length
  )).getDisplayValues()[0].slice(0, CONFIG.DATA_HEADERS.length);
  if (headers.join('|') === CONFIG.DATA_HEADERS.join('|')) return active;

  const oldRows = active.getLastRow() > 1
    ? active.getRange(2, 1, active.getLastRow() - 1, active.getLastColumn()).getDisplayValues()
    : [];
  const normalized = oldRows.map(function (row) {
    const result = normalizeIndexRow_(row);
    if (!result[14]) result[14] = new Date().toISOString();
    return result;
  });
  replaceIndexRows_(active, normalized);
  return active;
}

function swapStagingIndex_(database, staging) {
  const properties = PropertiesService.getScriptProperties();
  const active = ensureCurrentIndexSheet_();
  if (active.getSheetId() === staging.getSheetId()) {
    throw new Error('Sheet staging không được trùng với sheet chỉ mục đang hoạt động.');
  }
  const activeName = CONFIG.ACTIVE_INDEX_SHEET_NAME;
  const stagingName = CONFIG.STAGING_INDEX_SHEET_NAME;
  const temporaryName = 'Index_swap_' + Date.now();
  const previousActiveId = properties.getProperty('ACTIVE_INDEX_SHEET_ID');
  try {
    active.setName(temporaryName);
    staging.setName(activeName);
    active.setName(stagingName);
    properties.setProperty('ACTIVE_INDEX_SHEET_ID', String(staging.getSheetId()));
  } catch (error) {
    try {
      if (staging.getName() === activeName && active.getName() === stagingName) {
        staging.setName('Index_swap_recovery_' + Date.now());
        active.setName(activeName);
        staging.setName(stagingName);
      } else if (staging.getName() === activeName) {
        staging.setName(stagingName);
        if (active.getName() === temporaryName) active.setName(activeName);
      }
      if (active.getName() === temporaryName) active.setName(activeName);
      if (previousActiveId) {
        properties.setProperty('ACTIVE_INDEX_SHEET_ID', previousActiveId);
      }
    } catch (restoreError) {
      throw new Error(
        'Không thể đổi sheet chỉ mục và cũng không thể khôi phục tên cũ. ' +
        'Lỗi cập nhật: ' + error.message + '. Lỗi khôi phục: ' + restoreError.message
      );
    }
    throw new Error(
      'Không thể đổi sheet chỉ mục; chỉ mục cũ được giữ nguyên. Chi tiết: ' +
      error.message
    );
  }
}

function readIndexRows_(sheet) {
  if (sheet.getLastRow() < 2) return [];
  const width = getIndexDataWidth_(sheet);
  return sheet.getRange(2, 1, sheet.getLastRow() - 1, width).getDisplayValues()
    .map(function (row) { return normalizeIndexRow_(row, width); });
}

function readOlderIndexRowsWithRetry_(catalogType) {
  const maxAttempts = 3;
  let attempts = 0;
  let lastError = null;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    attempts += 1;
    try {
      return readIndexRows_(getOlderDataSheet_(catalogType));
    } catch (error) {
      lastError = error;
      const message = error && error.message ? error.message : String(error);
      const transient = /service spreadsheets failed|internal error|temporar|timed out|rate limit|try again/i
        .test(message);
      if (!transient || attempt === maxAttempts - 1) break;
      Utilities.sleep(500 * Math.pow(2, attempt));
    }
  }

  const detail = lastError && lastError.message
    ? lastError.message
    : String(lastError || 'Lỗi không xác định');
  throw new Error(
    'Không đọc được bảng Older sau ' + attempts + ' lần thử ' +
    '(Spreadsheet ID ' + CONFIG.OLDER_DATABASE_SPREADSHEET_ID + '). ' +
    'Nếu lỗi tiếp tục, kiểm tra bảng còn tồn tại và tài khoản triển khai Web App có quyền truy cập. ' +
    'Chi tiết: ' + detail
  );
}

function replaceIndexRows_(sheet, rows) {
  const width = getIndexDataWidth_(sheet);
  const headers = sheet.getRange(1, 1, 1, width).getDisplayValues()[0];
  sheet.clearContents();
  sheet.getRange(1, 1, 1, width).setValues([headers]);
  writeRowsInBatches_(sheet, rows, 2, width);
}

function listVersionedDrawings(catalogType) {
  requireDrawingAccess_('viewer');
  const selectedType = normalizeCatalogType_(catalogType);
  const allRows = readVersionRows_(selectedType);
  const drawings = Object.create(null);
  allRows.forEach(function (row) {
    const folderId = row[12];
    const fileName = row[1];
    const folderName = row[13];
    if (!folderName || !fileName) return;
    const drawingKey = getDrawingFileKey_(fileName);
    const key = String(folderId || folderName) + '\u001f' + drawingKey;
    if (!drawings[key]) {
      drawings[key] = {
        key: key,
        folderId: folderId,
        folderName: folderName,
        fileName: fileName,
        versions: Object.create(null)
      };
    }
    const version = row[15] || 'V1';
    const fileId = String(row[0] || '');
    const versionKey = version + '\u001f' + fileId;
    drawings[key].versions[versionKey] = {
      version: version,
      fileId: fileId,
      fileName: fileName,
      updatedAt: row[14] || ''
    };
  });
  return Object.keys(drawings).map(function (key) {
    const drawing = drawings[key];
    drawing.versions = Object.keys(drawing.versions)
      .map(function (versionKey) { return drawing.versions[versionKey]; })
      .sort(function (a, b) {
        return parseVersionNumber_(a.version) - parseVersionNumber_(b.version) ||
          a.fileName.localeCompare(b.fileName, undefined, { numeric: true, sensitivity: 'base' });
      });
    if (drawing.versions.length) {
      drawing.fileName = drawing.versions[drawing.versions.length - 1].fileName;
    }
    return drawing;
  }).sort(function (a, b) {
    return a.fileName.localeCompare(b.fileName, undefined, { numeric: true, sensitivity: 'base' });
  });
}

function compareDrawingVersions(folderId, fileName, versionA, versionB, catalogType) {
  requireDrawingAccess_('viewer');
  const rows = readVersionRows_(catalogType).filter(function (row) {
    return (row[12] === folderId || row[13] === folderId) &&
      getDrawingFileKey_(row[1]) === getDrawingFileKey_(fileName);
  });
  const left = refreshComparisonRows_(rows.filter(function (row) {
    return row[15] === versionA;
  }));
  const right = refreshComparisonRows_(rows.filter(function (row) {
    return row[15] === versionB;
  }));
  if (!left.length || !right.length) throw new Error('Không tìm thấy dữ liệu của phiên bản cần so sánh.');

  const leftMap = rowsByComparisonKey_(left);
  const rightMap = rowsByComparisonKey_(right);
  const keys = Object.keys(leftMap);
  Object.keys(rightMap).forEach(function (key) {
    if (keys.indexOf(key) === -1) keys.push(key);
  });
  return {
    folderName: left[0][13],
    fileName: fileName,
    versionA: versionA,
    versionB: versionB,
    rows: keys.map(function (key) {
      const leftRow = leftMap[key];
      const rightRow = rightMap[key];
      const identity = leftRow || rightRow;
      const isPdfRow = String(identity[2] || '').toUpperCase() === 'PDF';
      return {
        isPdf: isPdfRow,
        itemLabel: [
          identity[4],
          identity[5],
          isPdfRow && cleanPdfNoValue_(identity[24])
            ? 'No. ' + cleanPdfNoValue_(identity[24])
            : '',
          isPdfRow ? identity[27] : ''
        ].filter(Boolean).join(' / '),
        itemNameA: leftRow ? leftRow[6] : '',
        materialNoA: leftRow ? leftRow[23] : '',
        profileNoA: leftRow ? leftRow[7] : '',
        drawingNoA: leftRow ? leftRow[8] : '',
        quantityA: leftRow ? leftRow[9] : '',
        designValueA: leftRow ? leftRow[10] : '',
        productColor1A: leftRow ? leftRow[16] : '',
        productColor2A: leftRow ? leftRow[17] : '',
        productColor3A: leftRow ? leftRow[18] : '',
        productColor4A: leftRow ? leftRow[19] : '',
        productColor5A: leftRow ? leftRow[20] : '',
        productColor6A: leftRow ? leftRow[21] : '',
        pdfNoA: leftRow && isPdfRow ? cleanPdfNoValue_(leftRow[24]) : '',
        pdfMaterialNameA: leftRow && isPdfRow ? cleanPdfMetadataValue_(leftRow[25]) : '',
        pdfSpecificationA: leftRow && isPdfRow ? cleanPdfMetadataValue_(leftRow[26]) : '',
        pdfPartsCodeA: leftRow && isPdfRow ? cleanPdfMetadataValue_(leftRow[27]) : '',
        pdfPointForUseA: leftRow && isPdfRow ? cleanPdfMetadataValue_(leftRow[28]) : '',
        pdfDivisionForUseA: leftRow && isPdfRow ? cleanPdfMetadataValue_(leftRow[29]) : '',
        pdfRemarksA: leftRow && isPdfRow ? cleanPdfMetadataValue_(leftRow[30]) : '',
        itemNameB: rightRow ? rightRow[6] : '',
        materialNoB: rightRow ? rightRow[23] : '',
        profileNoB: rightRow ? rightRow[7] : '',
        drawingNoB: rightRow ? rightRow[8] : '',
        quantityB: rightRow ? rightRow[9] : '',
        designValueB: rightRow ? rightRow[10] : '',
        productColor1B: rightRow ? rightRow[16] : '',
        productColor2B: rightRow ? rightRow[17] : '',
        productColor3B: rightRow ? rightRow[18] : '',
        productColor4B: rightRow ? rightRow[19] : '',
        productColor5B: rightRow ? rightRow[20] : '',
        productColor6B: rightRow ? rightRow[21] : '',
        pdfNoB: rightRow && isPdfRow ? cleanPdfNoValue_(rightRow[24]) : '',
        pdfMaterialNameB: rightRow && isPdfRow ? cleanPdfMetadataValue_(rightRow[25]) : '',
        pdfSpecificationB: rightRow && isPdfRow ? cleanPdfMetadataValue_(rightRow[26]) : '',
        pdfPartsCodeB: rightRow && isPdfRow ? cleanPdfMetadataValue_(rightRow[27]) : '',
        pdfPointForUseB: rightRow && isPdfRow ? cleanPdfMetadataValue_(rightRow[28]) : '',
        pdfDivisionForUseB: rightRow && isPdfRow ? cleanPdfMetadataValue_(rightRow[29]) : '',
        pdfRemarksB: rightRow && isPdfRow ? cleanPdfMetadataValue_(rightRow[30]) : ''
      };
    })
  };
}

function refreshComparisonRows_(indexedRows) {
  const rowsByFileId = Object.create(null);
  indexedRows.forEach(function (row) {
    const fileId = String(row[0] || '');
    if (!fileId) throw new Error('Dữ liệu version thiếu ID file nguồn; không thể xác minh để so sánh.');
    if (!rowsByFileId[fileId]) rowsByFileId[fileId] = [];
    rowsByFileId[fileId].push(row);
  });

  return Object.keys(rowsByFileId).reduce(function (refreshedRows, fileId) {
    const sourceRows = rowsByFileId[fileId];
    if (String(sourceRows[0][2] || '').toUpperCase() === 'PDF') {
      Array.prototype.push.apply(refreshedRows, sourceRows);
      return refreshedRows;
    }
    const file = DriveApp.getFileById(fileId);
    if (isPdfDrawingFile_(file.getName(), file.getMimeType())) {
      Array.prototype.push.apply(refreshedRows, sourceRows);
      return refreshedRows;
    }
    const folderId = String(sourceRows[0][12] || '');
    const folder = folderId
      ? DriveApp.getFolderById(folderId)
      : {
        getId: function () { return ''; },
        getName: function () { return sourceRows[0][13] || ''; }
      };
    const freshRows = extractDriveFileData_(file, folder).rows;
    const indexedByKey = rowsByComparisonKey_(sourceRows);
    const freshByKey = rowsByComparisonKey_(freshRows);
    const keys = Object.keys(indexedByKey);
    if (keys.length !== Object.keys(freshByKey).length ||
      keys.some(function (key) { return !freshByKey[key]; })) {
      throw new Error(
        'Số dòng đã lập chỉ mục không khớp file nguồn "' + file.getName() +
        '". Không thể so sánh an toàn; hãy quét lại dữ liệu.'
      );
    }
    keys.forEach(function (key) {
      const row = freshByKey[key].slice();
      row[15] = indexedByKey[key][15];
      refreshedRows.push(row);
    });
    return refreshedRows;
  }, []);
}

function rowsByComparisonKey_(rows) {
  const map = Object.create(null);
  const occurrences = Object.create(null);
  rows.forEach(function (row) {
    const base = [
      row[4], row[5], row[7], row[8], row[24], row[27], row[29]
    ].join('\u001f');
    const occurrence = occurrences[base] || 0;
    occurrences[base] = occurrence + 1;
    const key = base + '\u001f' + occurrence;
    map[key] = row;
  });
  return map;
}

function readVersionRows_(catalogType) {
  const selectedType = normalizeCatalogType_(catalogType);
  const database = ensureDatabaseSpreadsheet_();
  const active = selectedType === 'buzai'
    ? getActiveIndexSheet_(database)
    : getCatalogIndexSheet_(database, selectedType);
  const currentRows = active ? readIndexRows_(active) : [];
  const olderRows = readOlderIndexRowsWithRetry_(selectedType);
  return currentRows.concat(olderRows);
}

function getMaxStoredDrawingVersion_(folderId, fileName, catalogType) {
  return getMaxStoredDrawingVersionFromRows_(
    readVersionRows_(catalogType),
    folderId,
    fileName
  );
}

function getMaxStoredDrawingVersionFromRows_(rows, folderId, fileName) {
  const drawingKey = getDrawingFileKey_(fileName);
  return rows.reduce(function (maximum, row) {
    if (String(row[12] || '') !== String(folderId || '') ||
      getDrawingFileKey_(row[1]) !== drawingKey) {
      return maximum;
    }
    return Math.max(maximum, parseVersionNumber_(row[15]));
  }, 0);
}

function hasArchivedDrawingRevision_(
  incomingFileId,
  fileName,
  revision,
  revisionCache,
  catalogType
) {
  if (!revision || !revision.revision || !revision.date) return false;
  const drawingKey = getDrawingFileKey_(fileName);
  const selectedType = normalizeCatalogType_(catalogType);
  if (revisionCache && !revisionCache[drawingKey]) {
    revisionCache[drawingKey] = Object.create(null);
    const root = DriveApp.getFolderById(getDriveFolderId_());
    const olderRows = readOlderIndexRowsWithRetry_(selectedType);
    const archivedFileIds = Object.create(null);
    olderRows.forEach(function (row) {
      if (getDrawingFileKey_(row[1]) === drawingKey) {
        archivedFileIds[String(row[0] || '')] = true;
      }
    });
    const olderFolders = root.getFoldersByName(CONFIG.OLDER_FOLDER_NAME);
    while (olderFolders.hasNext()) {
      const olderFiles = findDrawingFilesByKey_(olderFolders.next(), fileName, {
        includeCopyFiles: selectedType === 'v2'
      });
      for (let index = 0; index < olderFiles.length; index += 1) {
        const file = olderFiles[index];
        if (file.getId() === incomingFileId || !archivedFileIds[file.getId()]) continue;
        const history = readDrawingRevisionInfoForFile_(file);
        rememberArchivedDrawingRevision_(
          revisionCache,
          drawingKey,
          history
        );
      }
    }
  }

  if (revisionCache) {
    return !!revisionCache[drawingKey][revision.revision + '\u001f' + revision.date];
  }

  const root = DriveApp.getFolderById(getDriveFolderId_());
  const olderRows = readOlderIndexRowsWithRetry_(selectedType);
  const archivedFileIds = Object.create(null);
  olderRows.forEach(function (row) {
    if (getDrawingFileKey_(row[1]) === drawingKey) {
      archivedFileIds[String(row[0] || '')] = true;
    }
  });
  const olderFolders = root.getFoldersByName(CONFIG.OLDER_FOLDER_NAME);
  while (olderFolders.hasNext()) {
    const olderFiles = findDrawingFilesByKey_(olderFolders.next(), fileName, {
      includeCopyFiles: selectedType === 'v2'
    });
    for (let index = 0; index < olderFiles.length; index += 1) {
      const file = olderFiles[index];
      if (file.getId() === incomingFileId || !archivedFileIds[file.getId()]) continue;
      const history = readDrawingRevisionInfoForFile_(file);
      if ((history.revisions || []).some(function (item) {
        return item.revision === revision.revision && item.date === revision.date;
      })) {
        return true;
      }
    }
  }
  return false;
}

function rememberArchivedDrawingRevision_(revisionCache, drawingKey, history) {
  if (!revisionCache || !history || !history.revisions) return;
  if (!revisionCache[drawingKey]) revisionCache[drawingKey] = Object.create(null);
  history.revisions.forEach(function (item) {
    if (item.revision && item.date) {
      revisionCache[drawingKey][item.revision + '\u001f' + item.date] = true;
    }
  });
}

function searchDrawingIndex(query) {
  requireDrawingAccess_('viewer');
  const criteria = normalizeSearchCriteria_(query || {});
  const selectedType = normalizeCatalogType_(query && query.catalogType);
  const exportToSheet = !!(query && query.exportToSheet);
  const properties = PropertiesService.getScriptProperties();
  const buildState = selectedType === 'buzai'
    ? properties.getProperty('BUILD_STATE')
    : null;
  const state = buildState ? JSON.parse(buildState) : null;
  const requestedOffset = Number(query && query.offset);
  const offset = Number.isFinite(requestedOffset) ? Math.max(0, Math.floor(requestedOffset)) : 0;
  const requestedPage = Math.floor(offset / CONFIG.MAX_RESULTS);
  const version = properties.getProperty('INDEX_DATA_VERSION') || '0';
  const criteriaKey = JSON.stringify([
    criteria.quickSearch,
    criteria.productCodeFilters,
    criteria.itemName,
    criteria.profileNo,
    criteria.drawingNo,
    criteria.quantity,
    criteria.designValue,
    criteria.folderId,
    criteria.sourceFileId
  ]);
  const criteriaHash = hashSearchCriteria_(criteriaKey);
  const cache = CacheService.getScriptCache();
  const cachedSheetIdKey = 'CATALOG_SHEET_ID_' + selectedType;
  const fastSheetId = selectedType === 'buzai'
    ? Number(properties.getProperty('ACTIVE_INDEX_SHEET_ID'))
    : Number(properties.getProperty(cachedSheetIdKey));
  if (!state && !exportToSheet && fastSheetId) {
    const fastPrefix = 'drawing_page_v23_' + selectedType + '_' + fastSheetId + '_' +
      version + '_' + criteriaHash + '_';
    const cachedBundle = getCachedSearchBundle_(
      cache,
      fastPrefix,
      requestedPage,
      CONFIG.SEARCH_LOOKAHEAD_PAGES
    );
    if (cachedBundle) return cachedBundle;
  }

  const database = ensureDatabaseSpreadsheet_();
  const activeSheet = getCatalogIndexSheet_(database, selectedType);
  const activeId = activeSheet ? activeSheet.getSheetId() : 0;
  if (activeId && selectedType !== 'buzai' && fastSheetId !== activeId) {
    properties.setProperty(cachedSheetIdKey, String(activeId));
  }
  const cacheable = !!activeId;
  const resultCachePrefix = 'drawing_page_v23_' + selectedType + '_' + activeId + '_' +
    version + '_' + criteriaHash + '_';
  if (cacheable && !exportToSheet && activeId !== fastSheetId) {
    const cachedPage = getCachedSearchBundle_(
      cache,
      resultCachePrefix,
      requestedPage,
      CONFIG.SEARCH_LOOKAHEAD_PAGES
    );
    if (cachedPage) return cachedPage;
  }

  const stagingSheet = state ? getSheetById_(database, state.stageId) : null;
  const sheetProgress = state
    ? getSheetById_(database, state.sheetProgressId)
    : null;
  const fileSheetStates = Object.create(null);
  if (sheetProgress && sheetProgress.getLastRow() > 1) {
    sheetProgress.getRange(2, 1, sheetProgress.getLastRow() - 1, 8)
      .getDisplayValues()
      .forEach(function (row) {
        if (!row[0]) return;
        if (!fileSheetStates[row[0]]) {
          fileSheetStates[row[0]] = { total: 0, ready: 0 };
        }
        fileSheetStates[row[0]].total += 1;
        if (row[6] === 'READY') fileSheetStates[row[0]].ready += 1;
      });
  }
  const completedFileIds = Object.create(null);
  Object.keys(fileSheetStates).forEach(function (fileId) {
    const progress = fileSheetStates[fileId];
    if (progress.total && progress.ready === progress.total) {
      completedFileIds[fileId] = true;
    }
  });
  const completedFileCount = Object.keys(completedFileIds).length;
  const useStaging = stagingSheet && !activeSheet;
  const sheet = useStaging ? stagingSheet : (activeSheet || stagingSheet);
  const partial = !!stagingSheet;
  if (!sheet) {
    throw new Error('Chưa có dữ liệu chỉ mục. Bấm Quét lại Drive để bắt đầu đọc thư mục.');
  }
  const lastRow = sheet.getLastRow();
  const dataHeaders = getCatalogDataHeaders_(sheet);
  const headers = sheet.getRange(1, 1, 1, CONFIG.DATA_HEADERS.length).getDisplayValues()[0];
  if (headers.join('|') !== CONFIG.DATA_HEADERS.join('|')) {
    throw new Error('Chỉ mục đang ở định dạng cũ. Hãy bấm “Quét lại Drive” để tạo chỉ mục mới.');
  }

  if (lastRow < 2) {
    if (exportToSheet) {
      throw new Error('Chưa có dữ liệu phù hợp để xuất ra Google Sheets.');
    }
    return {
      results: [],
      total: 0,
      catalogType: selectedType,
      dataHeaders: dataHeaders,
      visibleRawColumnIndexes: [],
      indexRecords: partial ? null : 0,
      offset: offset,
      pageSize: CONFIG.MAX_RESULTS,
      truncated: false,
      partial: partial,
      usingPreviousIndex: partial && !useStaging,
      processed: state ? state.processed : 0,
      fileCount: state ? state.manifestLastRow - 1 : 0,
      completedFiles: completedFileCount,
      processedFiles: state ? state.processed : 0,
      discoveredFiles: state ? state.discoveredFiles || 0 : 0,
      totalSheets: state ? state.totalSheets || 0 : 0,
      lastCompletedSheetName: state ? state.lastCompletedSheetName || '' : ''
    };
  }

  const rows = useStaging
    ? sheet.getRange(2, 1, lastRow - 1, getIndexDataWidth_(sheet)).getDisplayValues()
    : getCachedIndexRows_(
      sheet,
      lastRow,
      version
    );
  const matchingRows = [];
  rows.forEach(function (row) {
    if (partial && useStaging && !completedFileIds[row[0]]) return;
    const quickSearch = matchesQuickSearch_(criteria.quickSearch, row, [
      row[4], row[5], row[6], row[7], row[8], row[9], row[10],
      row[16], row[17], row[18], row[19], row[20], row[21], row[22], row[23],
      row[1], row[13]
    ].concat(row.slice(CONFIG.DATA_HEADERS.length)));
    const codeMatches = matchesProductCodeFilter_(row, criteria);
    const itemNameMatches = !criteria.itemName ||
      row[6].toLowerCase().indexOf(criteria.itemName) !== -1;
    const profileMatches = !criteria.profileNo ||
      row[7].toLowerCase().indexOf(criteria.profileNo) !== -1;
    const drawingMatches = !criteria.drawingNo ||
      row[8].toLowerCase().indexOf(criteria.drawingNo) !== -1;
    const quantityMatches = !criteria.quantity ||
      row[9].toLowerCase().indexOf(criteria.quantity) !== -1;
    const designValueMatches = !criteria.designValue ||
      row[10].toLowerCase().indexOf(criteria.designValue) !== -1;
    const folderMatches = !criteria.folderId || row[12] === criteria.folderId;
    const sourceFileMatches = !criteria.sourceFileId ||
      String(row[0] || '') === criteria.sourceFileId;
    if (quickSearch && codeMatches && itemNameMatches && profileMatches &&
      drawingMatches && quantityMatches && designValueMatches && folderMatches &&
      sourceFileMatches) {
      matchingRows.push(row);
    }
  });

  const total = matchingRows.length;
  const visibleRawColumnIndexes = selectedType === 'cfcpcList'
    ? getVisibleRawColumnIndexes_(matchingRows, dataHeaders)
    : [];
  if (exportToSheet) {
    return createDrawingSearchExport_(
      matchingRows,
      selectedType,
      dataHeaders,
      visibleRawColumnIndexes
    );
  }

  const pageCount = Math.ceil(total / CONFIG.MAX_RESULTS);
  const allPages = [];
  for (let page = 0; page < pageCount; page += 1) {
    const pageOffset = page * CONFIG.MAX_RESULTS;
    const pageResults = matchingRows
      .slice(pageOffset, pageOffset + CONFIG.MAX_RESULTS)
      .map(function (row) {
        return createDrawingSearchResult_(row, dataHeaders);
      });
    allPages.push({
      results: pageResults,
      total: total,
      catalogType: selectedType,
      dataVersion: version,
      dataHeaders: dataHeaders,
      visibleRawColumnIndexes: visibleRawColumnIndexes,
      indexRecords: partial ? null : rows.length,
      offset: pageOffset,
      pageSize: CONFIG.MAX_RESULTS,
      truncated: total > pageOffset + pageResults.length,
      partial: partial,
      usingPreviousIndex: partial && !useStaging,
      processed: state ? state.processed : 0,
      fileCount: state ? state.manifestLastRow - 1 : 0,
      completedFiles: completedFileCount,
      processedFiles: state ? state.processed : 0,
      discoveredFiles: state ? state.discoveredFiles || 0 : 0,
      totalSheets: state ? state.totalSheets || 0 : 0,
      lastCompletedSheetName: state ? state.lastCompletedSheetName || '' : ''
    });
  }
  if (cacheable && allPages.length) {
    return cacheAndBundleSearchPages_(
      cache,
      resultCachePrefix,
      allPages,
      requestedPage,
      CONFIG.SEARCH_LOOKAHEAD_PAGES
    ) || {
      results: [],
      total: total,
      catalogType: selectedType,
      dataHeaders: dataHeaders,
      visibleRawColumnIndexes: visibleRawColumnIndexes,
      indexRecords: partial ? null : rows.length,
      offset: offset,
      pageSize: CONFIG.MAX_RESULTS,
      truncated: false,
      partial: partial,
      usingPreviousIndex: partial && !useStaging,
      processed: state ? state.processed : 0,
      fileCount: state ? state.manifestLastRow - 1 : 0,
      completedFiles: completedFileCount,
      processedFiles: state ? state.processed : 0,
      discoveredFiles: state ? state.discoveredFiles || 0 : 0,
      totalSheets: state ? state.totalSheets || 0 : 0,
      lastCompletedSheetName: state ? state.lastCompletedSheetName || '' : ''
    };
  }
  return (allPages[requestedPage]) || {
    results: [],
    total: total,
    catalogType: selectedType,
    dataHeaders: dataHeaders,
    visibleRawColumnIndexes: visibleRawColumnIndexes,
    indexRecords: partial ? null : rows.length,
    offset: offset,
    pageSize: CONFIG.MAX_RESULTS,
    truncated: false,
    partial: partial,
    usingPreviousIndex: partial && !useStaging,
    processed: state ? state.processed : 0,
    fileCount: state ? state.manifestLastRow - 1 : 0,
    completedFiles: completedFileCount,
    processedFiles: state ? state.processed : 0,
    discoveredFiles: state ? state.discoveredFiles || 0 : 0,
    totalSheets: state ? state.totalSheets || 0 : 0,
    lastCompletedSheetName: state ? state.lastCompletedSheetName || '' : ''
  };
}

function createDrawingSearchResult_(row, dataHeaders) {
  const rawData = row.slice(CONFIG.DATA_HEADERS.length);
  const indicationColumn = getIndicationRawColumnIndex_(dataHeaders);
  if (indicationColumn !== -1) {
    rawData[indicationColumn] = getIndicationRawColumnValue_(row, dataHeaders);
  }
  const isPdf = String(row[2] || '').toUpperCase() === 'PDF';
  const itemName = isPdf ? cleanPdfDisplayValue_(row[6]) : row[6];
  const itemNo = row[5];
  const profileNo = row[7];
  const quantity = isPdf ? cleanPdfQuantityValue_(row[9]) : row[9];
  const productCodeColor = row[22] || '';
  const pdfNo = isPdf ? cleanPdfNoValue_(row[24]) : '';
  const hasLegacyOcrInCol24 = isPdf && Boolean(String(row[24] || '').trim()) && !pdfNo &&
    !String(row[25] || '').trim() && !String(row[26] || '').trim() &&
    !String(row[27] || '').trim();
  return {
    productCode: row[4],
    itemNo: itemNo,
    itemName: itemName,
    profileNo: profileNo,
    drawingNo: row[8],
    quantity: quantity,
    designValue: row[10],
    sourceFile: row[1],
    sheetName: row[2],
    sourceRow: row[3],
    sourceUrl: row[11],
    folderName: row[13],
    updatedAt: row[14] || '',
    version: row[15] || 'V1',
    productColor1: row[16] || '',
    productColor2: row[17] || '',
    productColor3: row[18] || '',
    productColor4: row[19] || '',
    productColor5: row[20] || '',
    productColor6: row[21] || '',
    productCodeColor: productCodeColor,
    materialNo: row[23] || '',
    pdfNo: pdfNo,
    pdfMaterialName: isPdf && !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[25]) : '',
    pdfSpecification: isPdf && !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[26]) : '',
    pdfPartsCode: isPdf && !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[27]) : '',
    pdfPointForUse: isPdf && !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[28]) : '',
    pdfDivisionForUse: isPdf && !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[29]) : '',
    pdfRemarks: isPdf && !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[30]) : '',
    rawData: rawData
  };
}

function getIndicationRawColumnIndex_(dataHeaders) {
  const firstRawColumn = CONFIG.DATA_HEADERS.length;
  for (let column = 0; column < CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT; column += 1) {
    const header = String((dataHeaders || [])[firstRawColumn + column] || '')
      .toLowerCase().replace(/[^a-z0-9]/g, '');
    if (header.indexOf('indicationofmessagelettersandcaremarks') !== -1) {
      return column;
    }
  }
  return -1;
}

function getIndicationRawColumnValue_(row, dataHeaders) {
  const firstRawColumn = CONFIG.DATA_HEADERS.length;
  const rawValues = row.slice(
    firstRawColumn,
    firstRawColumn + CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT
  ).map(function (value) {
    return String(value || '').trim();
  });
  const madeInValues = rawValues.filter(function (value) {
    return /\bmade\s+in\b/i.test(value);
  });
  const indicationColumn = getIndicationRawColumnIndex_(dataHeaders);
  const mergedColumn = indicationColumn === 46
    ? 47
    : indicationColumn === 47 ? 46 : -1;
  const fallbackValues = indicationColumn < 0
    ? []
    : [rawValues[indicationColumn], mergedColumn < 0 ? '' : rawValues[mergedColumn]];
  const values = (madeInValues.length ? madeInValues : fallbackValues)
    .filter(function (value, index, allValues) {
      return value && allValues.indexOf(value) === index;
    });
  return values.join(' / ');
}

function getRawColumnValue_(row, column, dataHeaders) {
  if (column === getIndicationRawColumnIndex_(dataHeaders)) {
    return getIndicationRawColumnValue_(row, dataHeaders);
  }
  return row[CONFIG.DATA_HEADERS.length + column] || '';
}

function exportDrawingSearchResults(query) {
  requireDrawingAccess_('viewer');
  const exportQuery = Object.assign({}, query || {}, { exportToSheet: true });
  return searchDrawingIndex(exportQuery);
}

function getVisibleRawColumnIndexes_(rows, dataHeaders) {
  const visibleIndexes = [];
  for (let column = 0; column < CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT; column += 1) {
    const header = String(
      (dataHeaders || [])[CONFIG.DATA_HEADERS.length + column] || ''
    ).toLowerCase().replace(/[^a-z0-9]/g, '');
    const isIndicationColumn =
      header.indexOf('indicationofmessagelettersandcaremarks') !== -1;
    const excludedByHeader =
      (header.indexOf('typogra') !== -1 && header.indexOf('transferprinting') !== -1) ||
      header.indexOf('displayrows') !== -1 ||
      (header.indexOf('amountofproducts') !== -1 && header.indexOf('outerpackage') !== -1) ||
      (header.indexOf('partsno') !== -1 && header.indexOf('labels') !== -1 &&
        header.indexOf('cautionsmark') !== -1);
    if (excludedByHeader || (column === 47 && !isIndicationColumn)) continue;
    const hasData = rows.some(function (row) {
      const value = String(getRawColumnValue_(row, column, dataHeaders)).trim();
      return value && value !== '—' && value !== '-';
    });
    if (hasData || isIndicationColumn) visibleIndexes.push(column);
  }
  return visibleIndexes;
}

function createDrawingSearchExport_(rows, catalogType, dataHeaders, visibleRawColumnIndexes) {
  if (!rows.length) {
    throw new Error('Không có dữ liệu phù hợp để xuất. Hãy kiểm tra bộ lọc hiện tại.');
  }
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    throw new Error('Bảng xuất đang được cập nhật. Vui lòng thử lại sau.');
  }
  try {
    const exportFolder = DriveApp.getFolderById(CONFIG.EXPORT_FOLDER_ID);
    const spreadsheet = getOrCreateDrawingExportSpreadsheet_(exportFolder);
    let sheet = getSheetByName_(spreadsheet, 'Dữ Liệu Bản Vẽ');
    if (!sheet) {
      sheet = spreadsheet.getSheets()[0];
      sheet.setName('Dữ Liệu Bản Vẽ');
    }
    let headers = [
      'STT', 'PRODUCT CODE', 'COLOR', 'ITEM NO.', 'ITEM / PART NAME',
      'MATERIAL NO', 'PROFILE NO.', 'DRAWING NO.', 'QUANTITY', 'DESIGN VALUE',
      'PRODUCT COLOR 1', 'PRODUCT COLOR 2', 'PRODUCT COLOR 3',
      'PRODUCT COLOR 4', 'PRODUCT COLOR 5', 'PRODUCT COLOR 6',
      'SOURCE FILE', 'SHEET', 'SOURCE ROW', 'SOURCE URL',
      'THƯ MỤC', 'NGÀY CẬP NHẬT', 'VERSION'
    ];
    let standardValues = rows.map(function (row, index) {
      return [
        index + 1, row[4], row[22], row[5], row[6], row[23], row[7], row[8], row[9],
        row[10], row[16], row[17], row[18], row[19], row[20], row[21],
        row[1], row[2], row[3], row[11], row[13], row[14], row[15] || 'V1'
      ];
    });
    const pdfTableOnly = catalogType === 'v2' && rows.every(function (row) {
      return String(row[2] || '').toUpperCase() === 'PDF';
    });
    if (pdfTableOnly) {
      headers = [
        '製品 / product',
        'サイズ / size',
        '商品コード / products code',
        'Name drawing',
        '部材名称 / name of BUZAI',
        '員数 / quantity',
        'VERSION'
      ].concat(CONFIG.PDF_METADATA_HEADERS, ['SOURCE URL']);
      standardValues = rows.map(function (row) {
        return [
          row[5],
          row[7],
          String(row[4] || '') + String(row[22] || ''),
          cleanPdfDrawingFileName_(row[1]),
          cleanPdfDisplayValue_(row[6]),
          cleanPdfQuantityValue_(row[9]),
          row[15] || 'V1',
          cleanPdfNoValue_(row[24]),
          cleanPdfMetadataValue_(row[25]),
          cleanPdfMetadataValue_(row[26]),
          cleanPdfMetadataValue_(row[27]),
          cleanPdfMetadataValue_(row[28]),
          cleanPdfMetadataValue_(row[29]),
          cleanPdfMetadataValue_(row[30]),
          row[11] || ''
        ];
      });
    } else if (catalogType === 'v2' && rows.some(function (row) {
      return String(row[2] || '').toUpperCase() === 'PDF';
    })) {
      headers = headers.concat(CONFIG.PDF_METADATA_HEADERS);
      standardValues = standardValues.map(function (values, index) {
        const sourceRow = rows[index];
        const isPdfRow = String(sourceRow[2] || '').toUpperCase() === 'PDF';
        return values.concat(isPdfRow
          ? [
            cleanPdfNoValue_(sourceRow[24]),
            cleanPdfMetadataValue_(sourceRow[25]),
            cleanPdfMetadataValue_(sourceRow[26]),
            cleanPdfMetadataValue_(sourceRow[27]),
            cleanPdfMetadataValue_(sourceRow[28]),
            cleanPdfMetadataValue_(sourceRow[29]),
            cleanPdfMetadataValue_(sourceRow[30])
          ]
          : ['', '', '', '', '', '', '']);
      });
    } else if (catalogType === 'cfcpcList') {
      const rawColumns = visibleRawColumnIndexes ||
        getVisibleRawColumnIndexes_(rows, dataHeaders);
      headers = headers.concat(rawColumns.map(function (column) {
        return (dataHeaders || [])[CONFIG.DATA_HEADERS.length + column] || '';
      }));
      standardValues = standardValues.map(function (values, index) {
        return values.concat(rawColumns.map(function (column) {
          return getRawColumnValue_(rows[index], column, dataHeaders);
        }));
      });
    }
    const values = standardValues.map(function (row) {
      return row.map(function (value) {
        return typeof value === 'string' && /^[=+\-@]/.test(value)
          ? "'" + value
          : value;
      });
    });
    sheet.clearContents();
    if (sheet.getMaxColumns() < headers.length) {
      sheet.insertColumnsAfter(
        sheet.getMaxColumns(),
        headers.length - sheet.getMaxColumns()
      );
    }
    const requiredRows = Math.max(1, values.length + 1);
    if (requiredRows > sheet.getMaxRows()) {
      sheet.insertRowsAfter(sheet.getMaxRows(), requiredRows - sheet.getMaxRows());
    }
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    if (values.length) {
      sheet.getRange(2, 1, values.length, headers.length).setValues(values);
    }
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.autoResizeColumns(1, headers.length);
    return {
      ok: true,
      url: spreadsheet.getUrl(),
      name: spreadsheet.getName(),
      rows: values.length
    };
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateDrawingExportSpreadsheet_(exportFolder) {
  const files = exportFolder.getFilesByName(CONFIG.EXPORT_SPREADSHEET_NAME);
  while (files.hasNext()) {
    const file = files.next();
    if (file.getMimeType() === MimeType.GOOGLE_SHEETS) {
      return SpreadsheetApp.openById(file.getId());
    }
  }
  const legacyFiles = exportFolder.getFiles();
  let latestLegacyFile = null;
  while (legacyFiles.hasNext()) {
    const file = legacyFiles.next();
    if (file.getMimeType() !== MimeType.GOOGLE_SHEETS ||
      !/^Dữ Liệu Bản Vẽ - \d{4}-\d{2}-\d{2} \d{6}$/.test(file.getName())) {
      continue;
    }
    if (!latestLegacyFile ||
      file.getLastUpdated().getTime() > latestLegacyFile.getLastUpdated().getTime()) {
      latestLegacyFile = file;
    }
  }
  if (latestLegacyFile) {
    latestLegacyFile.setName(CONFIG.EXPORT_SPREADSHEET_NAME);
    return SpreadsheetApp.openById(latestLegacyFile.getId());
  }
  const spreadsheet = SpreadsheetApp.create(CONFIG.EXPORT_SPREADSHEET_NAME);
  DriveApp.getFileById(spreadsheet.getId()).moveTo(exportFolder);
  return spreadsheet;
}

function refreshDriveIndex() {
  requireDrawingAccess_('editor');
  return startDriveIndexRefresh();
}

/**
 * Encodes a drawing catalog (active or older) into dictionary-compressed tuple chunks
 * so the browser can cache all rows in IndexedDB for 0ms pagination and local search.
 */
function getCompactCatalogSnapshot(catalogType, scope, startRow) {
  requireDrawingAccess_('viewer');
  const selectedType = normalizeCatalogType_(catalogType);
  const normalizedScope = String(scope || 'active').trim().toLowerCase() === 'older'
    ? 'older'
    : 'active';
  const start = Math.max(0, Math.floor(Number(startRow) || 0));
  const properties = PropertiesService.getScriptProperties();
  if (normalizedScope === 'active' && selectedType === 'buzai' &&
    properties.getProperty('BUILD_STATE')) {
    return { ok: false, building: true };
  }

  const version = properties.getProperty('INDEX_DATA_VERSION') || '0';
  const cache = CacheService.getScriptCache();
  const cacheKey = 'compact_snap_v1_' + normalizedScope + '_' + selectedType + '_' +
    version + '_' + start;
  try {
    const cached = cache.get(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch (error) {
    Logger.log('Cache compact snapshot không hợp lệ: ' + error.message);
  }

  const sheet = normalizedScope === 'older'
    ? getOlderDataSheet_(selectedType)
    : getCatalogIndexSheet_(ensureDatabaseSpreadsheet_(), selectedType);
  const lastRow = sheet ? sheet.getLastRow() : 0;
  const dataHeaders = sheet ? getCatalogDataHeaders_(sheet) : CONFIG.DATA_HEADERS.slice();
  const indicationColumn = selectedType === 'cfcpcList'
    ? getIndicationRawColumnIndex_(dataHeaders)
    : -1;
  if (!sheet || lastRow < 2) {
    return {
      ok: true,
      version: version,
      catalogType: selectedType,
      scope: normalizedScope,
      totalRows: 0,
      startRow: 0,
      nextRow: 0,
      hasMore: false,
      dataHeaders: dataHeaders,
      indicationColumn: indicationColumn,
      fileTable: [],
      rows: []
    };
  }

  const rows = getCachedIndexRows_(sheet, lastRow, version);
  const totalRows = rows.length;
  const maxChunkRows = CONFIG.COMPACT_SNAPSHOT_CHUNK_ROWS || 600;
  const endLimit = Math.min(totalRows, start + maxChunkRows);
  const fileTable = [];
  const fileIndexByKey = Object.create(null);
  const compactRows = [];
  let approxBytes = 600;

  for (let i = start; i < endLimit; i += 1) {
    const row = rows[i];
    const fileId = String(row[0] || '');
    const sourceFile = String(row[1] || '');
    const folderId = String(row[12] || '');
    const folderName = String(row[13] || '');
    const updatedAt = String(row[14] || '');
    const rowVersion = String(row[15] || 'V1');
    const fullUrl = String(row[11] || '');
    const hashIndex = fullUrl.indexOf('#');
    const baseUrl = hashIndex === -1 ? fullUrl : fullUrl.slice(0, hashIndex);
    const urlSuffix = hashIndex === -1
      ? (fullUrl.indexOf(baseUrl) === 0 ? '' : fullUrl)
      : fullUrl.slice(hashIndex);
    const fileKey = fileId + '\u001f' + folderId + '\u001f' + rowVersion + '\u001f' + baseUrl;
    let fileIdx = fileIndexByKey[fileKey];
    if (fileIdx === undefined) {
      fileIdx = fileTable.length;
      fileIndexByKey[fileKey] = fileIdx;
      fileTable.push([fileId, sourceFile, folderId, folderName, updatedAt, rowVersion, baseUrl]);
      approxBytes += fileId.length + sourceFile.length + folderName.length + baseUrl.length + 40;
    }

    const isPdf = String(row[2] || '').toUpperCase() === 'PDF';
    const itemName = isPdf ? cleanPdfDisplayValue_(row[6]) : (row[6] || '');
    const quantity = isPdf ? cleanPdfQuantityValue_(row[9]) : (row[9] || '');
    const tuple = [
      fileIdx,
      row[2] || '',
      row[3] || '',
      row[4] || '',
      row[5] || '',
      itemName,
      row[7] || '',
      row[8] || '',
      quantity,
      row[10] || '',
      urlSuffix,
      row[16] || '',
      row[17] || '',
      row[18] || '',
      row[19] || '',
      row[20] || '',
      row[21] || '',
      row[22] || '',
      row[23] || ''
    ];
    if (isPdf) {
      const pdfNo = cleanPdfNoValue_(row[24]);
      const hasLegacyOcrInCol24 = Boolean(String(row[24] || '').trim()) && !pdfNo &&
        !String(row[25] || '').trim() && !String(row[26] || '').trim() &&
        !String(row[27] || '').trim();
      tuple.push(
        pdfNo,
        !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[25]) : '',
        !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[26]) : '',
        !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[27]) : '',
        !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[28]) : '',
        !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[29]) : '',
        !hasLegacyOcrInCol24 ? cleanPdfMetadataValue_(row[30]) : ''
      );
    } else if (selectedType === 'cfcpcList') {
      for (let col = 0; col < CONFIG.CFCPC_LIST_SOURCE_COLUMN_COUNT; col += 1) {
        tuple.push(col === indicationColumn
          ? getIndicationRawColumnValue_(row, dataHeaders)
          : (row[CONFIG.DATA_HEADERS.length + col] || ''));
      }
    }
    while (tuple.length > 11 && tuple[tuple.length - 1] === '') {
      tuple.pop();
    }
    const tupleSize = JSON.stringify(tuple).length + 2;
    if (compactRows.length >= 25 && approxBytes + tupleSize > 74000) {
      break;
    }
    compactRows.push(tuple);
    approxBytes += tupleSize;
  }

  const nextRow = start + compactRows.length;
  const payload = {
    ok: true,
    version: version,
    catalogType: selectedType,
    scope: normalizedScope,
    totalRows: totalRows,
    startRow: start,
    nextRow: nextRow,
    hasMore: nextRow < totalRows,
    dataHeaders: start === 0 ? dataHeaders : null,
    indicationColumn: indicationColumn,
    fileTable: fileTable,
    rows: compactRows
  };
  try {
    const serialized = JSON.stringify(payload);
    if (serialized.length < 95000) {
      cache.put(cacheKey, serialized, CONFIG.SEARCH_CACHE_TTL_SECONDS);
    }
  } catch (error) {
    Logger.log('Không lưu được compact snapshot vào cache: ' + error.message);
  }
  return payload;
}

function getCachedSearchBundle_(cache, keyPrefix, requestedPage, lookaheadCount) {
  const pageIndexes = [requestedPage];
  for (let delta = 1; delta <= lookaheadCount; delta += 1) {
    pageIndexes.push(requestedPage + delta);
  }
  if (requestedPage > 0) pageIndexes.push(requestedPage - 1);

  const keys = pageIndexes.map(function (pageIndex) {
    return keyPrefix + pageIndex;
  });
  let entries;
  try {
    entries = cache.getAll(keys);
  } catch (error) {
    return null;
  }
  const primarySerialized = entries[keyPrefix + requestedPage];
  if (!primarySerialized) return null;

  const primary = JSON.parse(primarySerialized);
  const prefetchedPages = Object.create(null);
  let extraBytes = 0;
  pageIndexes.slice(1).forEach(function (pageIndex) {
    const raw = entries[keyPrefix + pageIndex];
    if (!raw || extraBytes > 75000) return;
    try {
      const sibling = JSON.parse(raw);
      delete sibling.dataHeaders;
      delete sibling.visibleRawColumnIndexes;
      const estimated = raw.length;
      if (extraBytes + estimated <= 80000) {
        prefetchedPages[pageIndex] = sibling;
        extraBytes += estimated;
      }
    } catch (error) {
      // ignore corrupted sibling cache entry
    }
  });
  if (Object.keys(prefetchedPages).length) {
    primary.prefetchedPages = prefetchedPages;
  }
  return primary;
}

function cacheAndBundleSearchPages_(cache, keyPrefix, allPages, requestedPage, lookaheadCount) {
  const batch = Object.create(null);
  allPages.forEach(function (pageResponse, pageIndex) {
    try {
      const serialized = JSON.stringify(pageResponse);
      if (serialized.length < 95000) {
        batch[keyPrefix + pageIndex] = serialized;
      }
    } catch (error) {
      Logger.log('Không tuần tự hóa được trang ' + pageIndex + ': ' + error.message);
    }
  });
  const keys = Object.keys(batch);
  for (let offset = 0; offset < keys.length; offset += 100) {
    const chunk = Object.create(null);
    keys.slice(offset, offset + 100).forEach(function (key) {
      chunk[key] = batch[key];
    });
    try {
      cache.putAll(chunk, CONFIG.SEARCH_CACHE_TTL_SECONDS);
    } catch (error) {
      Logger.log('Không lưu được nhóm trang vào cache: ' + error.message);
    }
  }

  const primary = allPages[requestedPage];
  if (!primary) return null;
  const bundleIndexes = [];
  for (let delta = 1; delta <= lookaheadCount; delta += 1) {
    bundleIndexes.push(requestedPage + delta);
  }
  if (requestedPage > 0) bundleIndexes.push(requestedPage - 1);

  const prefetchedPages = Object.create(null);
  let extraBytes = 0;
  bundleIndexes.forEach(function (pageIndex) {
    if (pageIndex < 0 || pageIndex >= allPages.length || extraBytes > 75000) return;
    const compact = Object.assign({}, allPages[pageIndex]);
    delete compact.dataHeaders;
    delete compact.visibleRawColumnIndexes;
    try {
      const size = JSON.stringify(compact).length;
      if (extraBytes + size <= 80000) {
        prefetchedPages[pageIndex] = compact;
        extraBytes += size;
      }
    } catch (error) {
      // ignore oversize sibling
    }
  });
  if (Object.keys(prefetchedPages).length) {
    primary.prefetchedPages = prefetchedPages;
  }
  return primary;
}

function searchOlderDrawingIndex(query) {
  requireDrawingAccess_('viewer');
  const criteria = normalizeSearchCriteria_(query || {});
  const selectedType = normalizeCatalogType_(query && query.catalogType);
  const properties = PropertiesService.getScriptProperties();
  const version = properties.getProperty('INDEX_DATA_VERSION') || '0';
  const requestedOffset = Number(query && query.offset);
  const offset = Number.isFinite(requestedOffset)
    ? Math.max(0, Math.floor(requestedOffset))
    : 0;
  const requestedPage = Math.floor(offset / CONFIG.MAX_RESULTS);
  const criteriaKey = JSON.stringify([
    criteria.quickSearch,
    criteria.productCodeFilters,
    criteria.itemName,
    criteria.profileNo,
    criteria.drawingNo,
    criteria.quantity,
    criteria.designValue,
    criteria.folderId,
    criteria.sourceFileId
  ]);
  const criteriaHash = hashSearchCriteria_(criteriaKey);
  const cache = CacheService.getScriptCache();
  const olderSheetIdKey = 'OLDER_SHEET_ID_' + selectedType;
  const fastOlderSheetId = Number(properties.getProperty(olderSheetIdKey));
  if (fastOlderSheetId) {
    const fastPrefix = 'drawing_older_page_v23_' + selectedType + '_' +
      fastOlderSheetId + '_' + version + '_' + criteriaHash + '_';
    const cachedBundle = getCachedSearchBundle_(
      cache,
      fastPrefix,
      requestedPage,
      CONFIG.SEARCH_LOOKAHEAD_PAGES
    );
    if (cachedBundle) return cachedBundle;
  }

  const sheet = getOlderDataSheet_(selectedType);
  const olderSheetId = sheet.getSheetId();
  if (olderSheetId && fastOlderSheetId !== olderSheetId) {
    properties.setProperty(olderSheetIdKey, String(olderSheetId));
  }
  const pageCachePrefix = 'drawing_older_page_v23_' + selectedType + '_' + olderSheetId + '_' +
    version + '_' + criteriaHash + '_';
  if (olderSheetId !== fastOlderSheetId) {
    const cachedPage = getCachedSearchBundle_(
      cache,
      pageCachePrefix,
      requestedPage,
      CONFIG.SEARCH_LOOKAHEAD_PAGES
    );
    if (cachedPage) return cachedPage;
  }

  const rows = readIndexRows_(sheet);
  const dataHeaders = getCatalogDataHeaders_(sheet);
  const matchingRows = rows.filter(function (row) {
    const quickSearch = matchesQuickSearch_(criteria.quickSearch, row, [
      row[4], row[5], row[6], row[7], row[8], row[9], row[10],
      row[16], row[17], row[18], row[19], row[20], row[21], row[22], row[23],
      row[1], row[13], row[15]
    ].concat(row.slice(CONFIG.DATA_HEADERS.length)));
    const codeMatches = matchesProductCodeFilter_(row, criteria);
    const itemNameMatches = !criteria.itemName ||
      String(row[6] || '').toLowerCase().indexOf(criteria.itemName) !== -1;
    const profileMatches = !criteria.profileNo ||
      String(row[7] || '').toLowerCase().indexOf(criteria.profileNo) !== -1;
    const drawingMatches = !criteria.drawingNo ||
      String(row[8] || '').toLowerCase().indexOf(criteria.drawingNo) !== -1;
    const quantityMatches = !criteria.quantity ||
      String(row[9] || '').toLowerCase().indexOf(criteria.quantity) !== -1;
    const designValueMatches = !criteria.designValue ||
      String(row[10] || '').toLowerCase().indexOf(criteria.designValue) !== -1;
    const folderMatches = !criteria.folderId ||
      String(row[12] || '') === criteria.folderId;
    const sourceFileMatches = !criteria.sourceFileId ||
      String(row[0] || '') === criteria.sourceFileId;
    return quickSearch && codeMatches && itemNameMatches && profileMatches &&
      drawingMatches && quantityMatches && designValueMatches && folderMatches &&
      sourceFileMatches;
  });

  const total = matchingRows.length;
  const visibleRawColumnIndexes = selectedType === 'cfcpcList'
    ? getVisibleRawColumnIndexes_(matchingRows, dataHeaders)
    : [];
  const allPages = [];
  const pageCount = Math.ceil(total / CONFIG.MAX_RESULTS);
  for (let page = 0; page < pageCount; page += 1) {
    const pageOffset = page * CONFIG.MAX_RESULTS;
    const pageRows = matchingRows.slice(pageOffset, pageOffset + CONFIG.MAX_RESULTS);
    allPages.push({
      results: pageRows.map(function (row) {
        return createDrawingSearchResult_(row, dataHeaders);
      }),
      total: total,
      catalogType: selectedType,
      dataVersion: version,
      dataHeaders: dataHeaders,
      visibleRawColumnIndexes: visibleRawColumnIndexes,
      offset: pageOffset,
      pageSize: CONFIG.MAX_RESULTS,
      truncated: total > pageOffset + pageRows.length
    });
  }
  if (allPages.length) {
    return cacheAndBundleSearchPages_(
      cache,
      pageCachePrefix,
      allPages,
      requestedPage,
      CONFIG.SEARCH_LOOKAHEAD_PAGES
    ) || {
      results: [],
      total: total,
      catalogType: selectedType,
      dataHeaders: dataHeaders,
      visibleRawColumnIndexes: visibleRawColumnIndexes,
      offset: offset,
      pageSize: CONFIG.MAX_RESULTS,
      truncated: false
    };
  }
  return {
    results: [],
    total: total,
    catalogType: selectedType,
    dataHeaders: dataHeaders,
    visibleRawColumnIndexes: visibleRawColumnIndexes,
    offset: offset,
    pageSize: CONFIG.MAX_RESULTS,
    truncated: false
  };
}

function hashSearchCriteria_(criteriaKey) {
  return Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, criteriaKey)
  ).replace(/=+$/g, '');
}

function getCachedIndexRows_(sheet, lastRow, dataVersion) {
  const rowCount = lastRow - 1;
  const chunkSize = CONFIG.INDEX_CACHE_CHUNK_ROWS;
  const chunkCount = Math.ceil(rowCount / chunkSize);
  const cache = CacheService.getScriptCache();
  const keyPrefix = 'drawing_index_' + sheet.getSheetId() + '_' + lastRow +
    '_' + getIndexDataWidth_(sheet) + '_' + chunkSize + '_' + dataVersion + '_';
  const keys = [];
  for (let index = 0; index < chunkCount; index += 1) {
    keys.push(keyPrefix + index);
  }

  const cachedChunks = Object.create(null);
  for (let offset = 0; offset < keys.length; offset += 100) {
    Object.assign(cachedChunks, cache.getAll(keys.slice(offset, offset + 100)));
  }
  const allCached = keys.every(function (key) {
    return Object.prototype.hasOwnProperty.call(cachedChunks, key);
  });
  if (allCached) {
    return keys.reduce(function (rows, key) {
      return rows.concat(JSON.parse(cachedChunks[key]));
    }, []);
  }

  const rows = sheet.getRange(2, 1, rowCount, getIndexDataWidth_(sheet))
    .getDisplayValues();
  const cacheBatch = Object.create(null);
  for (let index = 0; index < chunkCount; index += 1) {
    const start = index * chunkSize;
    const serialized = JSON.stringify(rows.slice(start, start + chunkSize));
    if (serialized.length >= 100000) continue;
    cacheBatch[keys[index]] = serialized;
  }
  const cacheKeys = Object.keys(cacheBatch);
  for (let offset = 0; offset < cacheKeys.length; offset += 100) {
    const batch = Object.create(null);
    cacheKeys.slice(offset, offset + 100).forEach(function (key) {
      batch[key] = cacheBatch[key];
    });
    try {
      cache.putAll(batch, CONFIG.SEARCH_CACHE_TTL_SECONDS);
    } catch (error) {
      Logger.log('Không lưu được một nhóm chỉ mục vào cache: ' + error.message);
    }
  }
  return rows;
}

function normalizeSearchCriteria_(query) {
  const quickSearch = String(query.quickSearch || '').trim().toLowerCase();
  const productInput = String(query.productCode || '').trim();
  const productCodeFilters = [];
  const seenProductCodes = Object.create(null);
  const productCodeLookup = Object.create(null);
  const productCodeColorLookup = Object.create(null);
  productInput.split(/[\s,;，、；|]+/).forEach(function (token) {
    if (!token) return;
    const normalized = normalizeCode_(token);
    if (normalized.length < 6) {
      throw new Error('Mỗi Product Code cần có ít nhất 6 ký tự: ' + token);
    }
    if (seenProductCodes[normalized]) return;
    seenProductCodes[normalized] = true;
    productCodeFilters.push(normalized);
    const prefix = normalized.slice(0, 6);
    const color = normalizeProductCodeColor_(normalized.slice(6));
    if (!color) {
      productCodeLookup[prefix] = true;
      return;
    }
    if (!productCodeColorLookup[prefix]) {
      productCodeColorLookup[prefix] = Object.create(null);
    }
    productCodeColorLookup[prefix][color] = true;
  });
  const itemName = String(query.itemName || '').trim().toLowerCase();
  const profileNo = String(query.profileNo || '').trim().toLowerCase();
  const drawingNo = String(query.drawingNo || '').trim().toLowerCase();
  const quantity = String(query.quantity || '').trim().toLowerCase();
  const designValue = String(query.designValue || '').trim().toLowerCase();
  const folderId = String(query.folderId || '').trim();
  const sourceFileId = String(query.sourceFileId || '').trim();
  return {
    quickSearch: quickSearch,
    productCodeFilters: productCodeFilters,
    productCodeLookup: productCodeLookup,
    productCodeColorLookup: productCodeColorLookup,
    itemName: itemName,
    profileNo: profileNo,
    drawingNo: drawingNo,
    quantity: quantity,
    designValue: designValue,
    folderId: folderId,
    sourceFileId: sourceFileId
  };
}

function extractFileRecords_(spreadsheet, source) {
  const records = [];
  spreadsheet.getSheets().forEach(function (sheet) {
    extractSheetRecords_(sheet, source).forEach(function (row) {
      records.push(row);
    });
  });
  return records;
}

function extractSheetRecords_(sheet, source) {
  const records = [];
  const rowCount = sheet.getLastRow();
  const colCount = sheet.getLastColumn();
  if (!rowCount || !colCount) return records;

  const range = sheet.getRange(1, 1, rowCount, colCount);
  const values = range.getDisplayValues();
  const richTextValues = range.getRichTextValues();
  const mergedValues = buildMergedValueMap_(range, values);
  const mergedRanges = range.getMergedRanges();
  const productColorColumns = findProductColorColumns_(values, mergedRanges);
  const productColorCache = Object.create(null);
  const descriptionCache = Object.create(null);
  const pairs = findQuantityDesignPairs_(values);
  if (!pairs.length) {
    if (containsProductCodeMarkers_(values) || containsQuantityDesignMarkers_(values)) {
      throw new Error(
        'Sheet "' + sheet.getName() +
        '" có Product Code hoặc tiêu đề Quantity / Design Value nhưng không nhận diện được cấu trúc dữ liệu.'
      );
    }
    return records;
  }

  const pairsByColumns = Object.create(null);
  pairs.forEach(function (pair) {
    const key = pair.quantityColumn + ':' + pair.designColumn;
    if (!pairsByColumns[key]) pairsByColumns[key] = [];
    pairsByColumns[key].push(pair);
  });

  Object.keys(pairsByColumns).forEach(function (key) {
    const columnPairs = pairsByColumns[key];
    let previousProductCodeGroups = [];
    columnPairs.forEach(function (pair, index) {
      pair.startRow = index ? columnPairs[index - 1].headerRow + 1 : 0;
      pair.endRow = index + 1 < columnPairs.length
        ? columnPairs[index + 1].headerRow
        : rowCount;
      const codeHeader = findProductCodeHeader_(values, pair.headerRow);
      pair.productCodeColumn = codeHeader ? codeHeader.column : 0;
      pair.productCodeColorColumn = codeHeader
        ? findProductCodeColorColumn_(values, codeHeader.row)
        : 0;
      pair.productCodeGroups = pair.productCodeColumn
        ? findProductCodeGroupsInRows_(
          values, mergedValues, pair.headerRow + 1, pair.endRow,
          pair.productCodeColumn, pair.productCodeColorColumn
        )
        : findProductCodes_(
          values, mergedValues, pair.quantityColumn, pair.headerRow, pair.startRow
        );
      if (pair.productCodeGroups.length) {
        previousProductCodeGroups = pair.productCodeGroups;
      } else if (!pair.productCodeColumn && previousProductCodeGroups.length) {
        pair.productCodeGroups = previousProductCodeGroups;
      }
      pair.prefixes = pair.productCodeGroups.map(function (group) {
        return group.prefix;
      });
    });
  });

  pairs.forEach(function (pair) {
    if (!pair.prefixes.length && hasValuesBelowHeader_(values, pair, pair.endRow)) {
      throw new Error(
        'Không xác định được Product Code cho dữ liệu Quantity / Design Value trong sheet "' +
        sheet.getName() + '" (cột ' + columnLetter_(pair.quantityColumn) + ').'
      );
    }
    const pairRecordLookup = Object.create(null);
    for (let row = pair.headerRow + 1; row < pair.endRow; row += 1) {
      if (!pair.prefixes.length) continue;
      const quantity = values[row][pair.quantityColumn - 1] || '';
      const designValue = values[row][pair.designColumn - 1] || '';
      if (!quantity && !designValue) continue;

      const profileNo = getEffectiveValue_(row, 6, values, mergedValues).trim();
      const drawingNo = getEffectiveValue_(row, 7, values, mergedValues).trim();
      const itemNo = getEffectiveValue_(row, 1, values, mergedValues).trim();
      const itemName = nearbyDescription_(
        row, values, mergedValues, rowCount, descriptionCache
      );
      const materialNo = nearbyMaterialNumbers_(
        row, values, mergedValues, rowCount
      );
      const productColors = readProductColorValues_(
        row, values, mergedValues, richTextValues, rowCount,
        productColorColumns, productColorCache
      );
      const sourceUrl = source.url + '#gid=' + sheet.getSheetId() + '&range=' +
        columnLetter_(pair.quantityColumn) + (row + 1);
      const productCodeGroups = pair.productCodeColumn
        ? findProductCodeGroupsInRow_(
          row, values, mergedValues,
          pair.productCodeColumn, pair.productCodeColorColumn
        )
        : pair.productCodeGroups;
      productCodeGroups.forEach(function (group) {
        const record = [
          source.id, source.name, sheet.getName(), String(row + 1), group.prefix,
          itemNo, itemName, profileNo, drawingNo, quantity, designValue, sourceUrl,
          source.folderId, source.folderName
        ].concat(productColors, [group.colors.join('\n'), materialNo]);
        if (pair.productCodeColumn) {
          const recordKey = JSON.stringify([
            group.prefix, itemNo, itemName, profileNo, drawingNo,
            quantity, designValue
          ].concat(productColors, [materialNo]));
          if (Object.prototype.hasOwnProperty.call(pairRecordLookup, recordKey)) {
            const existing = records[pairRecordLookup[recordKey]];
            existing[20] = mergeProductCodeColors_(existing[20], record[20]);
            return;
          }
          pairRecordLookup[recordKey] = records.length;
        }
        records.push(record);
      });
    }
  });
  const expectedRecordWidth = CONFIG.DATA_HEADERS.length - 2;
  if (records.some(function (record) {
    return record.length !== expectedRecordWidth;
  })) {
    throw new Error(
      'Số cột dữ liệu trích xuất không khớp schema trong sheet "' +
      sheet.getName() + '".'
    );
  }
  return records;
}

function findQuantityDesignPairs_(values) {
  const pairs = [];
  for (let row = 0; row < values.length; row += 1) {
    const normalized = values[row].map(normalizeHeader_);
    for (let column = 0; column < normalized.length; column += 1) {
      if (normalized[column].indexOf('quantity') === -1 &&
        normalized[column].indexOf('suryo') === -1) continue;
      if (normalized[column + 1] &&
        (normalized[column + 1].indexOf('designvalue') !== -1 ||
          normalized[column + 1].indexOf('design') !== -1)) {
        pairs.push({
          quantityColumn: column + 1,
          designColumn: column + 2,
          headerRow: row
        });
      }
    }
  }
  return pairs;
}

function findProductColorColumns_(values, mergedRanges) {
  const colors = Array.from({ length: 6 }, function () {
    return { headerRow: -1, columns: Object.create(null) };
  });
  values.forEach(function (row, rowIndex) {
    row.forEach(function (value, columnIndex) {
      const colorNumber = getProductColorNumber_(value);
      if (!colorNumber) return;
      const color = colors[colorNumber - 1];
      if (color.headerRow !== -1 && color.headerRow !== rowIndex) return;
      color.headerRow = rowIndex;

      const sheetRow = rowIndex + 1;
      const sheetColumn = columnIndex + 1;
      const merged = mergedRanges.filter(function (candidate) {
        return candidate.getRow() <= sheetRow &&
          sheetRow < candidate.getRow() + candidate.getNumRows() &&
          candidate.getColumn() <= sheetColumn &&
          sheetColumn < candidate.getColumn() + candidate.getNumColumns();
      })[0];
      const firstColumn = merged ? merged.getColumn() : sheetColumn;
      const lastColumn = merged
        ? firstColumn + merged.getNumColumns() - 1
        : sheetColumn;
      for (let column = firstColumn; column <= lastColumn; column += 1) {
        color.columns[column] = true;
      }
    });
  });
  return colors.map(function (color) {
    return {
      headerRow: color.headerRow,
      columns: Object.keys(color.columns).map(Number)
    };
  });
}

function getProductColorNumber_(value) {
  const text = String(value || '').normalize('NFKC');
  const match = /productcolor([1-6])/.exec(normalizeHeader_(text)) ||
    /製品色\s*([1-6])/.exec(text.replace(/\s/g, ''));
  return match ? Number(match[1]) : 0;
}

function readProductColorValues_(
  row, values, mergedValues, richTextValues, rowCount, colors, cache
) {
  const bounds = getItemRowBounds_(row, values, mergedValues, rowCount);
  const cacheKey = bounds.firstRow + ':' + bounds.lastRow;
  if (cache && Object.prototype.hasOwnProperty.call(cache, cacheKey)) {
    return cache[cacheKey].slice();
  }
  const productColors = colors.map(function (color) {
    if (color.headerRow < 0 || !color.columns.length) return '';
    const lines = [];
    const seen = Object.create(null);
    for (let candidate = bounds.firstRow; candidate <= bounds.lastRow; candidate += 1) {
      if (candidate <= color.headerRow) continue;
      color.columns.forEach(function (column) {
        const richText = richTextValues[candidate] &&
          richTextValues[candidate][column - 1];
        const cellText = richText ? richText.getText() : '';
        const text = String(cellText ||
          getEffectiveValue_(candidate, column, values, mergedValues)).trim();
        if (!text) return;
        text.split(/\r?\n/).forEach(function (line) {
          const value = line.trim();
          if (!value) return;
          const key = value.normalize('NFKC').replace(/\s+/g, ' ').toLowerCase();
          if (seen[key]) return;
          seen[key] = true;
          lines.push(value);
        });
      });
    }
    return lines.join('\n');
  });
  if (cache) cache[cacheKey] = productColors.slice();
  return productColors;
}

function findProductCodes_(values, mergedValues, quantityColumn, headerRow, startRow) {
  const sameColumnCodes = findFullProductCodes_(
    values, mergedValues, headerRow, startRow, quantityColumn
  );
  const fullCodes = sameColumnCodes.length
    ? sameColumnCodes
    : findFullProductCodes_(values, mergedValues, headerRow, startRow);
  const found = Object.create(null);
  fullCodes.forEach(function (full) {
    const prefix = full.slice(0, 6);
    const color = normalizeProductCodeColor_(full.slice(6));
    if (!found[prefix]) found[prefix] = Object.create(null);
    if (color) found[prefix][color] = true;
  });
  return Object.keys(found).map(function (prefix) {
    return {
      prefix: prefix,
      colors: Object.keys(found[prefix])
    };
  });
}

function findProductCodeHeader_(values, targetRow) {
  let best = null;
  values.forEach(function (row, rowIndex) {
    row.forEach(function (value, columnIndex) {
      const header = normalizeHeader_(value);
      if (header.indexOf('productcode') !== 0 ||
        header.indexOf('productcodecolor') === 0) return;
      const candidate = {
        column: columnIndex + 1,
        row: rowIndex,
        distance: Math.abs(rowIndex - targetRow)
      };
      if (!best || candidate.distance < best.distance) best = candidate;
    });
  });
  return best;
}

function findProductCodeColorColumn_(values, headerRow) {
  const row = values[headerRow] || [];
  for (let column = 0; column < row.length; column += 1) {
    const header = normalizeHeader_(row[column]);
    if (header === 'color' || header === 'colour' ||
      header === 'productcodecolor') return column + 1;
  }
  return 0;
}

function findProductCodeGroupsInRows_(
  values, mergedValues, startRow, endRow, codeColumn, colorColumn
) {
  const byPrefix = Object.create(null);
  for (let row = startRow; row < endRow; row += 1) {
    findProductCodeGroupsInRow_(
      row, values, mergedValues, codeColumn, colorColumn
    ).forEach(function (group) {
      if (!byPrefix[group.prefix]) byPrefix[group.prefix] = Object.create(null);
      group.colors.forEach(function (color) {
        byPrefix[group.prefix][color] = true;
      });
    });
  }
  return Object.keys(byPrefix).map(function (prefix) {
    return { prefix: prefix, colors: Object.keys(byPrefix[prefix]) };
  });
}

function findProductCodeGroupsInRow_(
  row, values, mergedValues, codeColumn, colorColumn
) {
  if (!codeColumn) return [];
  const fullCode = normalizeCode_(
    getEffectiveValue_(row, codeColumn, values, mergedValues)
  );
  if (!isFullProductCode_(fullCode)) return [];
  const prefix = fullCode.slice(0, 6);
  let color = normalizeProductCodeColor_(fullCode.slice(6));
  if (!color && colorColumn) {
    color = normalizeProductCodeColor_(
      getEffectiveValue_(row, colorColumn, values, mergedValues)
    );
  }
  return [{ prefix: prefix, colors: color ? [color] : [] }];
}

function mergeProductCodeColors_(firstValue, secondValue) {
  const values = [];
  const seen = Object.create(null);
  [firstValue, secondValue].forEach(function (value) {
    String(value || '').split(/\r?\n/).forEach(function (line) {
      const color = line.trim();
      const key = normalizeProductCodeColor_(color);
      if (!key || seen[key]) return;
      seen[key] = true;
      values.push(color);
    });
  });
  return values.join('\n');
}

function findFullProductCodes_(values, mergedValues, headerRow, startRow, column) {
  const found = Object.create(null);
  for (let row = startRow || 0; row < headerRow; row += 1) {
    const firstColumn = column || 1;
    const lastColumn = column || (values[row] ? values[row].length : 0);
    for (let currentColumn = firstColumn; currentColumn <= lastColumn; currentColumn += 1) {
      const full = normalizeCode_(
        getEffectiveValue_(row, currentColumn, values, mergedValues)
      );
      if (isFullProductCode_(full)) found[full] = true;
    }
  }
  return Object.keys(found);
}

function columnLetter_(column) {
  let value = column;
  let letters = '';
  while (value > 0) {
    const remainder = (value - 1) % 26;
    letters = String.fromCharCode(65 + remainder) + letters;
    value = Math.floor((value - 1) / 26);
  }
  return letters;
}

function containsProductCodeMarkers_(values) {
  return values.some(function (row) {
    return row.some(function (value) {
      return isFullProductCode_(normalizeCode_(value));
    });
  });
}

function containsQuantityDesignMarkers_(values) {
  return values.some(function (row) {
    return row.some(function (value) {
      const header = normalizeHeader_(value);
      return header.indexOf('quantity') !== -1 ||
        header.indexOf('suryo') !== -1 ||
        header.indexOf('designvalue') !== -1;
    });
  });
}

function isFullProductCode_(value) {
  return value.length >= 6 && /^8[A-Z0-9]{5,23}$/.test(value) &&
    /[A-Z]/.test(value) && /[0-9]/.test(value);
}

function hasValuesBelowHeader_(values, pair, endRow) {
  for (let row = pair.headerRow + 1; row < endRow; row += 1) {
    if (values[row][pair.quantityColumn - 1] || values[row][pair.designColumn - 1]) return true;
  }
  return false;
}

function buildMergedValueMap_(range, values) {
  const map = Object.create(null);
  range.getMergedRanges().forEach(function (merged) {
    const startRow = merged.getRow();
    const startColumn = merged.getColumn();
    const value = values[startRow - 1][startColumn - 1];
    if (!value) return;
    for (let row = startRow; row < startRow + merged.getNumRows(); row += 1) {
      for (let column = startColumn; column < startColumn + merged.getNumColumns(); column += 1) {
        map[row + ':' + column] = value;
      }
    }
  });
  return map;
}

function getEffectiveValue_(row, column, values, mergedValues) {
  const value = values[row] && values[row][column - 1];
  return value !== undefined && value !== '' ? String(value) :
    String(mergedValues[(row + 1) + ':' + column] || '');
}

function nearbyDescription_(row, values, mergedValues, rowCount, cache) {
  const bounds = getItemRowBounds_(row, values, mergedValues, rowCount);
  const cacheKey = bounds.firstRow + ':' + bounds.lastRow;
  if (cache && Object.prototype.hasOwnProperty.call(cache, cacheKey)) {
    return cache[cacheKey];
  }

  const descriptionLines = [];
  const descriptionLineKeys = Object.create(null);

  for (let candidate = bounds.firstRow; candidate <= bounds.lastRow; candidate += 1) {
    [4, 5].forEach(function (column) {
      const text = getEffectiveValue_(candidate, column, values, mergedValues).trim();
      if (!text) return;
      text.split(/\r?\n/).forEach(function (line) {
        const value = line.trim();
        if (!value || isMaterialCodeLine_(value)) return;
        const key = normalizeMaterialCode_(value);
        if (descriptionLineKeys[key]) return;
        descriptionLineKeys[key] = true;
        descriptionLines.push(value);
      });
    });
  }

  const description = descriptionLines.join('\n');
  if (cache) cache[cacheKey] = description;
  return description;
}

function nearbyMaterialNumbers_(row, values, mergedValues, rowCount) {
  const bounds = getItemRowBounds_(row, values, mergedValues, rowCount);
  const materials = [];
  const seen = Object.create(null);
  for (let candidate = bounds.firstRow; candidate <= bounds.lastRow; candidate += 1) {
    [4, 5].forEach(function (column) {
      const text = getEffectiveValue_(candidate, column, values, mergedValues).trim();
      if (!text) return;
      text.split(/\r?\n/).forEach(function (line) {
        const value = line.trim();
        if (!value) return;
        splitMaterialCodeTokens_(value).forEach(function (material) {
          const key = normalizeMaterialCode_(material);
          if (seen[key]) return;
          seen[key] = true;
          materials.push(material);
        });
      });
    });
  }
  return materials.join('\n');
}

function getItemRowBounds_(row, values, mergedValues, rowCount) {
  let firstRow = -1;
  let nextItemRow = rowCount;
  for (let candidate = row; candidate >= 0; candidate -= 1) {
    if (String(values[candidate] && values[candidate][0] || '').trim()) {
      firstRow = candidate;
      break;
    }
  }
  for (let candidate = row + 1; candidate < rowCount; candidate += 1) {
    if (String(values[candidate] && values[candidate][0] || '').trim()) {
      nextItemRow = candidate;
      break;
    }
  }
  if (firstRow < 0) {
    firstRow = row;
    nextItemRow = Math.min(nextItemRow, row + 4);
  } else if (nextItemRow === rowCount) {
    nextItemRow = Math.min(rowCount, firstRow + 13);
  }
  return {
    firstRow: firstRow,
    lastRow: Math.max(row, nextItemRow - 1)
  };
}

function normalizeMaterialCode_(value) {
  return String(value || '').normalize('NFKC').toUpperCase()
    .replace(/[\s\u00a0]/g, '')
    .replace(/[‐‑‒–—―ー−]/g, '-');
}

function isMaterialCodeLine_(value) {
  const tokens = splitMaterialCodeTokens_(value);
  const parts = String(value || '').trim().split(/[\s,;、，；]+/)
    .filter(Boolean);
  return parts.length > 0 && tokens.length === parts.length;
}

function splitMaterialCodeTokens_(value) {
  return String(value || '').trim().split(/[\s,;、，；]+/)
    .filter(function (token) {
      const normalized = normalizeMaterialCode_(token);
      return normalized.length >= 5 &&
        /^(?:[A-Z]{1,8}-)?[A-Z]{1,6}\d[A-Z0-9]*(?:[-./+][A-Z0-9]+)*$/
          .test(normalized);
    });
}

function normalizeHeader_(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function cleanPdfDrawingFileName_(value) {
  let text = String(value == null ? '' : value)
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  while (/^copy\s+of\s+/i.test(text)) {
    text = text.replace(/^copy\s+of\s+/i, '').trim();
  }
  return text.replace(/\.pdf$/i, '').trim();
}

function cleanPdfDisplayValue_(value) {
  let text = String(value == null ? '' : value)
    .replace(/\r/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  text = text.replace(/^(?:copy\s+of\s*)+/i, '').trim();
  return text;
}

function cleanPdfNoValue_(value) {
  const text = String(value == null ? '' : value)
    .normalize('NFKC')
    .replace(/[\u2460-\u2473]/g, function (char) {
      return String(char.charCodeAt(0) - 0x2460 + 1);
    })
    .replace(/\r?\n/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\.$/, '');
  if (!text || text.length > 20) return '';
  return /^(?:no\.?\s*)?\d{1,3}(?:\s*[,、・/]\s*\d{1,3})*$/i.test(text)
    ? text
    : '';
}

function cleanPdfMetadataValue_(value) {
  const lines = [];
  const seen = Object.create(null);
  String(value == null ? '' : value)
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .forEach(function (rawLine) {
      let line = rawLine.replace(/[ \t]+/g, ' ').trim();
      line = line.replace(/^(?:copy\s+of\s*)+/i, '').trim();
      line = line.replace(/^[△▲▽▼]\s*\d+(?:\s*[-_.\s]\s*\d+)?\s*/, '').trim();
      if (!line || /\.pdf\b/i.test(line) ||
        /^0?\d{3,}-V\d+-\d+$/i.test(line) ||
        /^[△▲▽▼]\s*\d+(?:\s*[-_.\s]\s*\d+)?$/.test(line)) {
        return;
      }
      const key = line.normalize('NFKC').toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      lines.push(line);
    });
  return lines.join('\n');
}

function cleanPdfQuantityValue_(value) {
  let text = String(value == null ? '' : value).trim();
  text = text.replace(/[０-９]/g, function (digit) {
    return String.fromCharCode(digit.charCodeAt(0) - 0xfee0);
  }).replace(/,/g, '.');
  return /^\d+(?:[.,]\d+)?(?:\s*(?:個|本|枚|台|式|組|セット|pcs?|pc|ea))?$/i.test(text)
    ? text
    : '';
}

function normalizeCode_(value) {
  return String(value || '').normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function normalizeProductCodeColor_(value) {
  return normalizeCode_(value).replace(/Z+$/g, '');
}

function matchesQuickSearch_(query, row, searchableValues) {
  if (!query) return true;
  const normalizedQuery = String(query || '').normalize('NFKC').trim().toLowerCase();
  const code = normalizeCode_(normalizedQuery);
  if (isFullProductCode_(code)) {
    if (normalizeCode_(row[4]) === code.slice(0, 6)) {
      const requestedColor = normalizeProductCodeColor_(code.slice(6));
      if (!requestedColor) return true;
      return String(row[22] || '').split(/\r?\n/).some(function (color) {
        return normalizeProductCodeColor_(color) === requestedColor;
      });
    }
    return String(row[2] || '').toUpperCase() === 'PDF' &&
      normalizeCode_(row[27]).indexOf(code) !== -1;
  }
  return searchableValues.some(function (value) {
    return String(value || '').normalize('NFKC').toLowerCase()
      .indexOf(normalizedQuery) !== -1;
  });
}

function matchesProductCodeFilter_(row, criteria) {
  if (!criteria.productCodeFilters.length) return true;
  const prefix = normalizeCode_(row[4]);
  if (criteria.productCodeLookup[prefix]) return true;
  const requestedColors = criteria.productCodeColorLookup[prefix];
  if (!requestedColors) return false;
  return String(row[22] || '').split(/\r?\n/).some(function (color) {
    return !!requestedColors[normalizeProductCodeColor_(color)];
  });
}

function getDrawingFileKey_(fileName) {
  let name = String(fileName || '').trim();
  while (/^copy\s+of\s+/i.test(name)) {
    name = name.replace(/^copy\s+of\s+/i, '').trim();
  }
  name = name
    .replace(/\.(xls|xlsx|xlsm|pdf)$/i, '')
    .replace(/[\u3000\s]+/g, '')
    .toUpperCase();
  if (!name) return '';

  const suffixMatch = /(OUTER|INNER)$/.exec(name);
  if (suffixMatch) {
    const variant = suffixMatch[1];
    const core = name.slice(0, -variant.length).replace(/[-_.]+$/, '');
    return core ? core + '\u001f' + variant : name;
  }
  return name;
}

function isGoogleDriveCopyFileName_(fileName) {
  return /^copy\s+of\s+/i.test(String(fileName || '').trim());
}

/**
 * Moves a redundant Drive file to Trash without throwing if permission fails.
 */
function trashDriveFileSafely_(fileId) {
  if (!fileId) return { trashed: false, error: 'Thiếu ID file.' };
  try {
    const file = DriveApp.getFileById(String(fileId));
    if (!file.isTrashed()) file.setTrashed(true);
    return { trashed: true, error: '' };
  } catch (error) {
    Logger.log('Không thể chuyển file trùng ' + fileId + ' vào Thùng rác: ' + error.message);
    return {
      trashed: false,
      error: error && error.message ? error.message : String(error)
    };
  }
}

/**
 * Picks one canonical file per drawing key for V2 routing (preferring non-copy,
 * then newest updatedAt) and moves redundant source duplicates to Trash safely.
 */
function selectCanonicalV2RoutingFiles_(files) {
  const groups = Object.create(null);
  const byFileId = Object.create(null);
  files.forEach(function (file) {
    if (!isRoutingSupportedFile_(file.name, file.mimeType, 'v2')) return;
    const drawingKey = getDrawingFileKey_(file.name);
    if (!drawingKey) {
      byFileId[file.id] = {
        selected: false,
        status: 'Bỏ qua',
        trashed: false,
        reason: isGoogleDriveCopyFileName_(file.name)
          ? 'Tên file Copy of không chứa mã bản vẽ hợp lệ.'
          : 'Tên file không chứa mã bản vẽ hợp lệ.'
      };
      return;
    }
    const groupType = isPdfDrawingFile_(file.name, file.mimeType) ? 'pdf' : 'sheet';
    const groupKey = groupType + '\u001f' + drawingKey;
    if (!groups[groupKey]) groups[groupKey] = [];
    groups[groupKey].push(file);
  });

  Object.keys(groups).forEach(function (groupKey) {
    const candidates = groups[groupKey].slice().sort(function (left, right) {
      const leftIsCopy = isGoogleDriveCopyFileName_(left.name);
      const rightIsCopy = isGoogleDriveCopyFileName_(right.name);
      if (leftIsCopy !== rightIsCopy) return leftIsCopy ? 1 : -1;
      const updatedDiff = (Number(right.updatedAt) || 0) - (Number(left.updatedAt) || 0);
      if (updatedDiff) return updatedDiff;
      return String(left.name || '').localeCompare(String(right.name || ''), undefined, {
        numeric: true,
        sensitivity: 'base'
      });
    });
    const canonical = candidates[0];
    const canonicalIsCopy = isGoogleDriveCopyFileName_(canonical.name);
    const canonicalHasNoCopy = !canonicalIsCopy;
    byFileId[canonical.id] = {
      selected: true,
      status: 'Đang chờ',
      trashed: false,
      reason: ''
    };
    if (candidates.length <= 1) return;

    const canonicalMd5 = getDriveFileMd5Checksum_(canonical.id);
    candidates.slice(1).forEach(function (duplicate) {
      const duplicateIsCopy = isGoogleDriveCopyFileName_(duplicate.name);
      const duplicateMd5 = getDriveFileMd5Checksum_(duplicate.id);
      const sameMd5 = Boolean(canonicalMd5 && duplicateMd5 && canonicalMd5 === duplicateMd5);
      const shouldTrash = sameMd5 || (canonicalIsCopy && duplicateIsCopy);
      const baseReason = canonicalHasNoCopy
        ? 'Trùng mã bản vẽ với bản chính "' + canonical.name +
        '" trong thư mục nguồn V2; giữ bản chính.'
        : 'Trùng mã bản vẽ trong thư mục nguồn V2 (đã ưu tiên bản mới nhất "' +
        canonical.name + '").';

      if (!shouldTrash) {
        byFileId[duplicate.id] = {
          selected: false,
          status: 'Bỏ qua',
          trashed: false,
          reason: 'Trùng mã bản vẽ nhưng khác nội dung (md5) với bản chính "' +
            canonical.name + '"; giữ lại để kiểm tra.'
        };
        return;
      }

      const trashResult = trashDriveFileSafely_(duplicate.id);
      byFileId[duplicate.id] = {
        selected: false,
        status: trashResult.trashed ? 'Đã xóa bản trùng' : 'Bỏ qua',
        trashed: trashResult.trashed,
        reason: trashResult.trashed
          ? (sameMd5
            ? 'Trùng nội dung với "' + canonical.name +
            '" trong thư mục nguồn V2; đã chuyển bản trùng vào Thùng rác.'
            : 'Bản sao Copy of trùng mã với "' + canonical.name +
            '" trong thư mục nguồn V2; đã chuyển bản trùng vào Thùng rác.')
          : baseReason + (trashResult.error
            ? ' (Không thể chuyển vào Thùng rác: ' + trashResult.error + ')'
            : '')
      };
    });
  });

  return { byFileId: byFileId };
}

/**
 * Reads Drive md5Checksum for binary duplicate comparison; returns '' if unavailable.
 */
function getDriveFileMd5Checksum_(fileId) {
  if (!fileId || typeof Drive === 'undefined' || !Drive.Files || !Drive.Files.get) {
    return '';
  }
  try {
    const meta = Drive.Files.get(String(fileId), {
      fields: 'md5Checksum',
      supportsAllDrives: true
    });
    return String(meta && meta.md5Checksum || '').trim().toLowerCase();
  } catch (error) {
    Logger.log('Không đọc được md5Checksum cho file ' + fileId + ': ' + error.message);
    return '';
  }
}

function findDrawingFilesByKey_(folder, fileName, options) {
  const includeCopyFiles = Boolean(options && options.includeCopyFiles);
  const key = getDrawingFileKey_(fileName);
  if (!key) return [];
  const searchToken = key.split('\u001f')[0];
  const matches = [];
  const escapedKey = searchToken.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  let pageToken = '';
  do {
    const queryOptions = {
      q: "'" + folder.getId() + "' in parents and name contains '" +
        escapedKey + "' and trashed = false",
      pageSize: 1000,
      fields: 'nextPageToken,files(id,name,mimeType)',
      supportsAllDrives: true,
      includeItemsFromAllDrives: true
    };
    if (pageToken) queryOptions.pageToken = pageToken;
    const response = Drive.Files.list(queryOptions);
    const incomingIsPdf = isPdfDrawingFile_(fileName, '');
    (response.files || []).forEach(function (item) {
      if (!includeCopyFiles && isGoogleDriveCopyFileName_(item.name)) return;
      const sameSupportedType = incomingIsPdf
        ? isPdfDrawingFile_(item.name, item.mimeType)
        : isSupportedDrawingFile_(item.name, item.mimeType);
      if (sameSupportedType &&
        getDrawingFileKey_(item.name) === key) {
        matches.push(DriveApp.getFileById(item.id));
      }
    });
    pageToken = response.nextPageToken || '';
  } while (pageToken);
  return matches;
}

function openDrawingSpreadsheet_(file) {
  const mimeType = file.getMimeType();
  if (mimeType === MimeType.GOOGLE_SHEETS) {
    return { spreadsheet: SpreadsheetApp.openById(file.getId()), temporaryId: '' };
  }
  return openExcelDrawingSpreadsheet_(file);
}

function isExcelDrawingFile_(name, mimeType) {
  return /\.(xls|xlsx|xlsm)$/i.test(String(name || '')) ||
    mimeType === 'application/vnd.ms-excel' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
}

function isPdfDrawingFile_(name, mimeType) {
  return /\.pdf$/i.test(String(name || '')) ||
    mimeType === 'application/pdf';
}

function isRoutingSupportedFile_(name, mimeType, routingType) {
  return isSupportedDrawingFile_(name, mimeType) ||
    (routingType === 'v2' && isPdfDrawingFile_(name, mimeType));
}

function isBrowserRoutingFile_(name, mimeType, routingType) {
  return isExcelDrawingFile_(name, mimeType) ||
    (routingType === 'v2' && isPdfDrawingFile_(name, mimeType));
}

function openExcelDrawingSpreadsheet_(file) {
  const mimeType = file.getMimeType();
  const name = file.getName();
  if (!/\.(xls|xlsx|xlsm)$/i.test(name) &&
    mimeType !== 'application/vnd.ms-excel' &&
    mimeType !== 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
    throw new Error('Định dạng không được hỗ trợ: ' + mimeType);
  }
  if (typeof Drive === 'undefined' || !Drive.Files || !Drive.Files.create) {
    throw new Error(
      'Dịch vụ Drive API v3 chưa được nạp trong project Apps Script. Kiểm tra appsscript.json ' +
      'có enabledAdvancedServices với userSymbol "Drive", serviceId "drive", version "v3"; ' +
      'sau đó thêm Drive API trong Services và bật Google Drive API trong Cloud project nếu được yêu cầu.'
    );
  }
  let temporaryId = '';
  try {
    const sourceFingerprint = file.getId() + '_' + file.getLastUpdated().getTime();
    const temporaryName = '__drawing_import__' + sourceFingerprint;
    let lastError = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const existing = findTemporaryConversion_(temporaryName);
        if (existing) {
          temporaryId = existing;
        } else {
          const blob = file.getBlob();
          const imported = Drive.Files.create({
            name: temporaryName,
            mimeType: MimeType.GOOGLE_SHEETS
          }, blob, { fields: 'id' });
          if (!imported || !imported.id) {
            throw new Error('Drive API không trả về ID file sau khi chuyển đổi.');
          }
          temporaryId = imported.id;
        }
        break;
      } catch (error) {
        lastError = error;
        if (attempt === 2 || !isRetryableDriveConversionError_(error)) throw error;
        Utilities.sleep(500 * Math.pow(2, attempt));
      }
    }
    if (!temporaryId) throw lastError || new Error('Không tạo được file Google Sheets tạm.');

    let spreadsheet = null;
    let openError = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        spreadsheet = SpreadsheetApp.openById(temporaryId);
        break;
      } catch (error) {
        openError = error;
        if (attempt < 2) Utilities.sleep(500 * Math.pow(2, attempt));
      }
    }
    if (!spreadsheet) throw openError || new Error('Không mở được file Google Sheets tạm.');
    return {
      spreadsheet: spreadsheet,
      temporaryId: temporaryId
    };
  } catch (error) {
    if (temporaryId) {
      DriveApp.getFileById(temporaryId).setTrashed(true);
    }
    throw new Error('Không chuyển đổi được file Excel "' + name + '": ' + error.message);
  }
}

function findTemporaryConversion_(name) {
  const escapedName = name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const response = Drive.Files.list({
    q: "name = '" + escapedName +
      "' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false",
    pageSize: 10,
    fields: 'files(id,name)'
  });
  const files = response.files || [];
  return files.length ? files[0].id : '';
}

function trashTemporaryConversion_(fileId) {
  try {
    DriveApp.getFileById(fileId).setTrashed(true);
  } catch (error) {
    Logger.log('Không dọn được file chuyển đổi tạm ' + fileId + ': ' + error.message);
  }
}

function isRetryableDriveConversionError_(error) {
  const message = String(error && error.message ? error.message : error);
  return /service error|internal error|backend error|timed? ?out|rate.?limit|too many requests|\b429\b|\b5\d\d\b/i
    .test(message);
}

function isSupportedDrawingFile_(name, mimeType) {
  return mimeType === MimeType.GOOGLE_SHEETS ||
    /\.(xls|xlsx|xlsm)$/i.test(String(name || '')) ||
    mimeType === 'application/vnd.ms-excel' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
}

function collectFiles_(folder, files, categoryId, categoryName) {
  const fileIterator = folder.getFiles();
  while (fileIterator.hasNext()) {
    files.push(toFileManifest_(fileIterator.next(), categoryId, categoryName));
  }
  const folderIterator = folder.getFolders();
  while (folderIterator.hasNext()) {
    const child = folderIterator.next();
    if (child.getName() !== CONFIG.OLDER_FOLDER_NAME) {
      collectFiles_(child, files, categoryId, categoryName);
    }
  }
}

function toFileManifest_(file, folderId, folderName) {
  return {
    id: file.getId(),
    name: file.getName(),
    mimeType: file.getMimeType(),
    url: file.getUrl(),
    updatedAt: file.getLastUpdated().toISOString(),
    folderId: folderId,
    folderName: folderName
  };
}

function ensureDatabaseSpreadsheet_() {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheetId = CONFIG.DATABASE_SPREADSHEET_ID;
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const bindingKey = 'INDEX_INITIAL_BINDING_ID_' + CONFIG.INITIAL_INDEX_SHEET_ID;
  const configuredSheet = getSheetById_(spreadsheet, CONFIG.INITIAL_INDEX_SHEET_ID);
  if (properties.getProperty(bindingKey) !== spreadsheetId) {
    const activeSheet = configuredSheet;
    if (!activeSheet) {
      throw new Error(
        'Không tìm thấy tab chỉ mục đã có (gid ' +
        CONFIG.INITIAL_INDEX_SHEET_ID + ') trong spreadsheet đã cấu hình.'
      );
    }
    const headers = activeSheet.getRange(
      1, 1, 1, CONFIG.DATA_HEADERS.length
    ).getDisplayValues()[0];
    if (!isCompatibleIndexHeader_(headers)) {
      throw new Error(
        'Tab chỉ mục đã cấu hình không có đúng tiêu đề dữ liệu. ' +
        'Không tạo spreadsheet mới để tránh làm sai lệch dữ liệu hiện có.'
      );
    }
    properties.setProperty('DATABASE_SPREADSHEET_ID', spreadsheetId);
    properties.setProperty('ACTIVE_INDEX_SHEET_ID', String(activeSheet.getSheetId()));
    properties.setProperty(bindingKey, spreadsheetId);
  } else if (properties.getProperty('DATABASE_SPREADSHEET_ID') !== spreadsheetId) {
    properties.setProperty('DATABASE_SPREADSHEET_ID', spreadsheetId);
  }

  const activeId = Number(properties.getProperty('ACTIVE_INDEX_SHEET_ID'));
  const activeSheet = activeId ? getSheetById_(spreadsheet, activeId) : null;
  if (configuredSheet && configuredSheet.getLastRow() > 1 &&
    (!activeSheet || activeSheet.getLastRow() <= 1)) {
    const headers = configuredSheet.getRange(
      1, 1, 1, CONFIG.DATA_HEADERS.length
    ).getDisplayValues()[0];
    if (isCompatibleIndexHeader_(headers)) {
      properties.setProperty(
        'ACTIVE_INDEX_SHEET_ID',
        String(configuredSheet.getSheetId())
      );
    }
  }

  return spreadsheet;
}

function ensureOlderDatabaseSpreadsheet_() {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheetId = CONFIG.OLDER_DATABASE_SPREADSHEET_ID;
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const sheet = getSheetById_(spreadsheet, CONFIG.OLDER_DATA_SHEET_ID);
  if (!sheet) {
    throw new Error(
      'Không tìm thấy tab Older đã chỉ định (spreadsheet ID ' +
      spreadsheetId + ', gid ' + CONFIG.OLDER_DATA_SHEET_ID + ').'
    );
  }
  ensureOlderHeaders_(sheet);
  if (properties.getProperty('OLDER_DATABASE_SPREADSHEET_ID') !== spreadsheetId) {
    properties.setProperty('OLDER_DATABASE_SPREADSHEET_ID', spreadsheetId);
  }
  return spreadsheet;
}

function getSheetByName_(spreadsheet, name) {
  return spreadsheet.getSheets().filter(function (sheet) {
    return sheet.getName() === name;
  })[0] || null;
}

function getOrCreateOperationalSheet_(spreadsheet, name, minimumColumns) {
  let sheet = getSheetByName_(spreadsheet, name);
  if (!sheet) sheet = spreadsheet.insertSheet(name);
  if (sheet.getMaxColumns() < minimumColumns) {
    sheet.insertColumnsAfter(
      sheet.getMaxColumns(),
      minimumColumns - sheet.getMaxColumns()
    );
  }
  return sheet;
}

function getSheetById_(spreadsheet, id) {
  return spreadsheet.getSheets().filter(function (sheet) {
    return sheet.getSheetId() === Number(id);
  })[0] || null;
}

function writeRowsInBatches_(sheet, rows, firstRow, columnCount) {
  if (!rows.length) return;
  const requiredRows = firstRow + rows.length - 1;
  if (requiredRows > sheet.getMaxRows()) {
    sheet.insertRowsAfter(sheet.getMaxRows(), requiredRows - sheet.getMaxRows());
  }
  for (let offset = 0; offset < rows.length; offset += CONFIG.RECORD_BATCH_SIZE) {
    const batch = rows.slice(offset, offset + CONFIG.RECORD_BATCH_SIZE).map(function (row) {
      const normalized = row.slice(0, columnCount);
      while (normalized.length < columnCount) normalized.push('');
      return normalized;
    });
    sheet.getRange(firstRow + offset, 1, batch.length, columnCount).setValues(batch);
  }
}

function scheduleContinuation_() {
  removeContinuationTriggers_();
  ScriptApp.newTrigger(CONFIG.CONTINUATION_HANDLER).timeBased().after(60 * 1000).create();
}

function hasContinuationTrigger_() {
  return ScriptApp.getProjectTriggers().some(function (trigger) {
    return trigger.getHandlerFunction() === CONFIG.CONTINUATION_HANDLER;
  });
}

function removeContinuationTriggers_() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === CONFIG.CONTINUATION_HANDLER) {
      ScriptApp.deleteTrigger(trigger);
    }
  });
}

function removeAbandonedBuildSheets_(database) {
  const activeId = Number(PropertiesService.getScriptProperties()
    .getProperty('ACTIVE_INDEX_SHEET_ID'));
  database.getSheets().forEach(function (sheet) {
    const name = sheet.getName();
    const isLegacyBuild = (
      name.indexOf('Index_build_') === 0 ||
      name.indexOf('Manifest_') === 0 ||
      name.indexOf('Folder_build_') === 0 ||
      name.indexOf('Folder_queue_build_') === 0 ||
      name.indexOf('Candidate_build_') === 0 ||
      name.indexOf('Sheet_build_') === 0
    ) && sheet.getSheetId() !== activeId;
    const isObsoleteIndex = (
      name.indexOf('Latest_') === 0 ||
      name.indexOf('Latest_upgrade_') === 0 ||
      name.indexOf('Index_swap_') === 0
    ) && sheet.getSheetId() !== activeId;
    if (isLegacyBuild || isObsoleteIndex) {
      database.deleteSheet(sheet);
      return;
    }
    if (sheet.getSheetId() !== activeId && (
      name === CONFIG.STAGING_INDEX_SHEET_NAME ||
      name === CONFIG.BUILD_MANIFEST_SHEET_NAME ||
      name === CONFIG.BUILD_PROGRESS_SHEET_NAME ||
      name === CONFIG.BUILD_FOLDER_QUEUE_SHEET_NAME ||
      name === CONFIG.BUILD_CANDIDATES_SHEET_NAME
    )) {
      sheet.clearContents();
    }
  });
}

function removeLegacyOperationalSheets_(database) {
  const serializedState = PropertiesService.getScriptProperties()
    .getProperty(CONFIG.ROUTING_STATE_KEY);
  const routingState = serializedState ? JSON.parse(serializedState) : null;
  const activeRoutingSheetId = routingState &&
    routingState.status === 'running'
    ? Number(routingState.sheetId)
    : 0;
  database.getSheets().forEach(function (sheet) {
    if (sheet.getName().indexOf('Route_') === 0 &&
      sheet.getSheetId() !== activeRoutingSheetId) {
      database.deleteSheet(sheet);
    }
  });
}

function hasBuildSheets_(database, state) {
  return !!state && !!getSheetById_(database, state.stageId) &&
    !!getSheetById_(database, state.manifestId) &&
    !!getSheetById_(database, state.sheetProgressId) &&
    !!getSheetById_(database, state.folderQueueId) &&
    !!getSheetById_(database, state.candidatesId);
}

function getActiveIndexSheet_(database) {
  const activeId = Number(PropertiesService.getScriptProperties()
    .getProperty('ACTIVE_INDEX_SHEET_ID'));
  return activeId ? getSheetById_(database, activeId) : null;
}

function hasPopulatedActiveIndex_(database) {
  const active = getActiveIndexSheet_(database);
  return !!active && active.getLastRow() > 1;
}

function shouldRestartFullRescan_(database, state) {
  return !!state && !!state.forceFullRescan &&
    hasPopulatedActiveIndex_(database);
}

function recordStatus_(status) {
  PropertiesService.getScriptProperties().setProperty('INDEX_STATUS', JSON.stringify(status));
}

const DRAWING_ACCESS_APP_CODE = 'DS';
const DRAWING_ACCESS_FALLBACK_CODE = 'DRAWING_SEARCH';
let drawingRequestAccessCache_ = null;

function getDrawingAccessProperties_() {
  const properties = PropertiesService.getScriptProperties();
  return {
    appCode: String(properties.getProperty('ACCESS_CONTROL_APP_CODE') || '').trim().toUpperCase(),
    spreadsheetId: String(properties.getProperty('ACCESS_CONTROL_SHEET_ID') || '').trim(),
    workspaceDomain: String(properties.getProperty('ACCESS_CONTROL_WORKSPACE_DOMAIN') || 'lixil.com').trim()
  };
}

function resolveDrawingAccess_(requiredRole) {
  const roleNeeded = String(requiredRole || 'viewer').trim().toLowerCase();
  const currentEmail = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  const neededLevel = AUTHCORE_CONFIG.roleLevels[roleNeeded];
  if (drawingRequestAccessCache_ &&
      currentEmail &&
      drawingRequestAccessCache_.email === currentEmail &&
      neededLevel &&
      AUTHCORE_CONFIG.roleLevels[drawingRequestAccessCache_.role] >= neededLevel) {
    return drawingRequestAccessCache_;
  }
  const cfg = getDrawingAccessProperties_();
  let resolved;
  if (cfg.appCode) {
    resolved = AuthCore_requireAccess(cfg.appCode, roleNeeded, cfg.spreadsheetId, cfg.workspaceDomain);
  } else {
    try {
      resolved = AuthCore_requireAccess(DRAWING_ACCESS_APP_CODE, roleNeeded, cfg.spreadsheetId, cfg.workspaceDomain);
    } catch (primaryErr) {
      const msg = primaryErr && primaryErr.message ? primaryErr.message : '';
      if (/không tìm thấy mã ứng dụng/i.test(msg)) {
        resolved = AuthCore_requireAccess(DRAWING_ACCESS_FALLBACK_CODE, roleNeeded, cfg.spreadsheetId, cfg.workspaceDomain);
      } else {
        throw primaryErr;
      }
    }
  }
  if (resolved && resolved.email && (!drawingRequestAccessCache_ ||
      drawingRequestAccessCache_.email !== resolved.email ||
      AUTHCORE_CONFIG.roleLevels[resolved.role] >= AUTHCORE_CONFIG.roleLevels[drawingRequestAccessCache_.role])) {
    drawingRequestAccessCache_ = resolved;
  }
  return resolved;
}

function requireDrawingAccess_(requiredRole) {
  return resolveDrawingAccess_(requiredRole);
}

function getDrawingAccessStatus_() {
  const rawEmail = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  try {
    const access = resolveDrawingAccess_('viewer');
    return {
      allowed: true,
      email: access.email,
      role: access.role,
      appCode: access.appCode,
      reason: ''
    };
  } catch (error) {
    return {
      allowed: false,
      email: rawEmail,
      role: '',
      appCode: DRAWING_ACCESS_APP_CODE,
      reason: error && error.message ? error.message : String(error)
    };
  }
}

const AUTHCORE_CONFIG = Object.freeze({
  usersSheet: 'Users',
  appsSheet: 'Apps',
  accessSheet: 'Access',
  auditSheet: 'AuditLog',
  roleLevels: Object.freeze({ viewer: 1, editor: 2, admin: 3 })
});

function AuthCore_requireAccess(appCode, requiredRole, spreadsheetId, workspaceDomain) {
  const email = AuthCore_getCurrentUserEmail(workspaceDomain);
  const code = String(appCode || '').trim().toUpperCase();
  const roleNeeded = String(requiredRole || 'viewer').trim().toLowerCase();
  if (!/^[A-Z][A-Z0-9_]{1,49}$/.test(code)) throw new Error('AuthCore: app code không hợp lệ.');
  if (!Object.prototype.hasOwnProperty.call(AUTHCORE_CONFIG.roleLevels, roleNeeded)) {
    throw new Error('AuthCore: vai trò yêu cầu không hợp lệ.');
  }

  const id = String(spreadsheetId || '').trim();
  if (!id) throw new Error('AuthCore: chưa cấu hình ACCESS_CONTROL_SHEET_ID.');
  const spreadsheet = SpreadsheetApp.openById(id);

  const app = AuthCore_findRecord_(spreadsheet, AUTHCORE_CONFIG.appsSheet, 0, code);
  if (!app) {
    throw new Error('AuthCore: không tìm thấy mã ứng dụng "' + code + '" trong sheet Apps (Sheet ID: ' + id.slice(0, 8) + '...).');
  }
  const appStatus = String(app[3] || '').trim().toLowerCase();
  if (appStatus !== 'integrated') {
    throw new Error('AuthCore: ứng dụng "' + code + '" đang ở trạng thái "' + (appStatus || 'trống') + '", cần "integrated".');
  }

  let user = AuthCore_findRecord_(spreadsheet, AUTHCORE_CONFIG.usersSheet, 0, email);
  if (user && String(user[2] || '').trim().toLowerCase() !== 'active') {
    throw new Error('AuthCore: tài khoản đã bị khóa.');
  }

  const accessSheet = AuthCore_getSheet_(spreadsheet, AUTHCORE_CONFIG.accessSheet);
  let rows = accessSheet.getDataRange().getValues();
  let grantedRole = '';
  let foundRevoked = false;
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === email &&
        String(rows[i][1]).trim().toUpperCase() === code) {
      const rowStatus = String(rows[i][3] || '').trim().toLowerCase();
      if (rowStatus === 'active') {
        grantedRole = String(rows[i][2] || '').trim().toLowerCase();
        break;
      }
      if (rowStatus === 'revoked') {
        foundRevoked = true;
      }
    }
  }

  if (!user || (!grantedRole && !foundRevoked)) {
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) {
      throw new Error('AuthCore: hệ thống đang bận đồng bộ quyền, vui lòng thử lại.');
    }
    try {
      const now = new Date();
      user = AuthCore_findRecord_(spreadsheet, AUTHCORE_CONFIG.usersSheet, 0, email);
      if (user) {
        if (String(user[2] || '').trim().toLowerCase() !== 'active') {
          throw new Error('AuthCore: tài khoản đã bị khóa.');
        }
      } else {
        const usersSheet = AuthCore_getSheet_(spreadsheet, AUTHCORE_CONFIG.usersSheet);
        const defaultName = AuthCore_defaultNameFromEmail_(email);
        usersSheet.appendRow([email, defaultName, 'active', now, now]);
        AuthCore_tryAppendAudit_(spreadsheet, 'system', 'AUTO_ADD_USER', email, code, defaultName);
      }

      rows = accessSheet.getDataRange().getValues();
      grantedRole = '';
      foundRevoked = false;
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).trim().toLowerCase() === email &&
            String(rows[i][1]).trim().toUpperCase() === code) {
          const rowStatus = String(rows[i][3] || '').trim().toLowerCase();
          if (rowStatus === 'active') {
            grantedRole = String(rows[i][2] || '').trim().toLowerCase();
            break;
          }
          if (rowStatus === 'revoked') {
            foundRevoked = true;
          }
        }
      }

      if (!grantedRole && !foundRevoked) {
        accessSheet.appendRow([email, code, 'viewer', 'active', now, 'auto']);
        grantedRole = 'viewer';
        AuthCore_tryAppendAudit_(spreadsheet, 'system', 'AUTO_VIEWER', email, code, 'Tự cấp viewer mặc định');
      }
    } finally {
      lock.releaseLock();
    }
  }

  if (foundRevoked && !grantedRole) {
    throw new Error('AuthCore: quyền truy cập ứng dụng đã bị thu hồi.');
  }

  const grantedLevel = AUTHCORE_CONFIG.roleLevels[grantedRole];
  if (!grantedLevel || grantedLevel < AUTHCORE_CONFIG.roleLevels[roleNeeded]) {
    throw new Error('AuthCore: không có quyền thực hiện chức năng này.');
  }

  return Object.freeze({ email: email, appCode: code, role: grantedRole });
}

function AuthCore_defaultNameFromEmail_(email) {
  const local = String(email || '').split('@')[0].trim();
  return local || String(email || '').trim();
}

function AuthCore_tryAppendAudit_(spreadsheet, actor, action, targetEmail, appCode, details) {
  try {
    const auditSheet = spreadsheet.getSheetByName(AUTHCORE_CONFIG.auditSheet);
    if (auditSheet) {
      auditSheet.appendRow([new Date(), actor, action, targetEmail, appCode, details]);
    }
  } catch (error) {
    Logger.log('AuthCore: không ghi được AuditLog: ' + error.message);
  }
}

function AuthCore_getCurrentUserEmail(workspaceDomain) {
  const email = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  if (!email) throw new Error('AuthCore: không xác định được email người dùng. Từ chối truy cập.');
  const domain = String(workspaceDomain || '').trim().toLowerCase().replace(/^@/, '');
  if (!domain) throw new Error('AuthCore: chưa cấu hình ACCESS_CONTROL_WORKSPACE_DOMAIN.');
  if (email.split('@')[1] !== domain) throw new Error('AuthCore: tài khoản ngoài Workspace bị từ chối.');
  return email;
}

function AuthCore_getSheet_(spreadsheet, sheetName) {
  const sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) throw new Error('AuthCore: không tìm thấy sheet "' + sheetName + '".');
  return sheet;
}

function AuthCore_findRecord_(spreadsheet, sheetName, keyColumn, key) {
  const rows = AuthCore_getSheet_(spreadsheet, sheetName).getDataRange().getValues();
  const expected = keyColumn === 0 ? String(key).trim().toLowerCase() : String(key).trim().toUpperCase();
  for (let i = 1; i < rows.length; i++) {
    const value = keyColumn === 0
      ? String(rows[i][keyColumn]).trim().toLowerCase()
      : String(rows[i][keyColumn]).trim().toUpperCase();
    if (value === expected) return rows[i];
  }
  return null;
}
