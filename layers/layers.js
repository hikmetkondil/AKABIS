var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_LCESINIR_1 = new ol.format.GeoJSON();
var features_LCESINIR_1 = format_LCESINIR_1.readFeatures(json_LCESINIR_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LCESINIR_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LCESINIR_1.addFeatures(features_LCESINIR_1);
var lyr_LCESINIR_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LCESINIR_1, 
                style: style_LCESINIR_1,
                popuplayertitle: 'İLCESINIR',
                interactive: true,
                title: '<img src="styles/legend/LCESINIR_1.png" /> İLCESINIR'
            });
var format_AKABISakbis_kml__mahalle_sinirlari_2 = new ol.format.GeoJSON();
var features_AKABISakbis_kml__mahalle_sinirlari_2 = format_AKABISakbis_kml__mahalle_sinirlari_2.readFeatures(json_AKABISakbis_kml__mahalle_sinirlari_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AKABISakbis_kml__mahalle_sinirlari_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AKABISakbis_kml__mahalle_sinirlari_2.addFeatures(features_AKABISakbis_kml__mahalle_sinirlari_2);
var lyr_AKABISakbis_kml__mahalle_sinirlari_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AKABISakbis_kml__mahalle_sinirlari_2, 
                style: style_AKABISakbis_kml__mahalle_sinirlari_2,
                popuplayertitle: 'AKABIS — akbis_kml__mahalle_sinirlari',
                interactive: true,
                title: '<img src="styles/legend/AKABISakbis_kml__mahalle_sinirlari_2.png" /> AKABIS — akbis_kml__mahalle_sinirlari'
            });
var format_SALIKOCAI_3 = new ol.format.GeoJSON();
var features_SALIKOCAI_3 = format_SALIKOCAI_3.readFeatures(json_SALIKOCAI_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SALIKOCAI_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SALIKOCAI_3.addFeatures(features_SALIKOCAI_3);
var lyr_SALIKOCAI_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SALIKOCAI_3, 
                style: style_SALIKOCAI_3,
                popuplayertitle: 'SAĞLIK OCAĞI',
                interactive: true,
                title: '<img src="styles/legend/SALIKOCAI_3.png" /> SAĞLIK OCAĞI'
            });
var format_yol_ayrilmisyol_alanlari_turef_4 = new ol.format.GeoJSON();
var features_yol_ayrilmisyol_alanlari_turef_4 = format_yol_ayrilmisyol_alanlari_turef_4.readFeatures(json_yol_ayrilmisyol_alanlari_turef_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_yol_ayrilmisyol_alanlari_turef_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_yol_ayrilmisyol_alanlari_turef_4.addFeatures(features_yol_ayrilmisyol_alanlari_turef_4);
var lyr_yol_ayrilmisyol_alanlari_turef_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_yol_ayrilmisyol_alanlari_turef_4, 
                style: style_yol_ayrilmisyol_alanlari_turef_4,
                popuplayertitle: 'YOL',
                interactive: true,
    title: 'YOLLAR<br />\
    <img src="styles/legend/yol_ayrilmisyol_alanlari_turef_4_0.png" /> Asfalt<br />\
    <img src="styles/legend/yol_ayrilmisyol_alanlari_turef_4_1.png" /> Parketaş<br />\
    <img src="styles/legend/yol_ayrilmisyol_alanlari_turef_4_2.png" /> Sathi kaplama<br />\
    <img src="styles/legend/yol_ayrilmisyol_alanlari_turef_4_3.png" /> <br />' });
var format_SPORALANI_5 = new ol.format.GeoJSON();
var features_SPORALANI_5 = format_SPORALANI_5.readFeatures(json_SPORALANI_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPORALANI_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPORALANI_5.addFeatures(features_SPORALANI_5);
var lyr_SPORALANI_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPORALANI_5, 
                style: style_SPORALANI_5,
                popuplayertitle: 'SPOR ALANI',
                interactive: true,
                title: '<img src="styles/legend/SPORALANI_5.png" /> SPOR ALANI'
            });
var format_OYUNPARKIVEYELALAN_6 = new ol.format.GeoJSON();
var features_OYUNPARKIVEYELALAN_6 = format_OYUNPARKIVEYELALAN_6.readFeatures(json_OYUNPARKIVEYELALAN_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OYUNPARKIVEYELALAN_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OYUNPARKIVEYELALAN_6.addFeatures(features_OYUNPARKIVEYELALAN_6);
var lyr_OYUNPARKIVEYELALAN_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OYUNPARKIVEYELALAN_6, 
                style: style_OYUNPARKIVEYELALAN_6,
                popuplayertitle: 'OYUN PARKI VE YEŞİL ALAN',
                interactive: true,
                title: '<img src="styles/legend/OYUNPARKIVEYELALAN_6.png" /> OYUN PARKI VE YEŞİL ALAN'
            });
var format_SOSYALTESSALANI_7 = new ol.format.GeoJSON();
var features_SOSYALTESSALANI_7 = format_SOSYALTESSALANI_7.readFeatures(json_SOSYALTESSALANI_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SOSYALTESSALANI_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SOSYALTESSALANI_7.addFeatures(features_SOSYALTESSALANI_7);
var lyr_SOSYALTESSALANI_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SOSYALTESSALANI_7, 
                style: style_SOSYALTESSALANI_7,
                popuplayertitle: 'SOSYAL TESİS ALANI',
                interactive: true,
                title: '<img src="styles/legend/SOSYALTESSALANI_7.png" /> SOSYAL TESİS ALANI'
            });
var format_OKULBNASI_8 = new ol.format.GeoJSON();
var features_OKULBNASI_8 = format_OKULBNASI_8.readFeatures(json_OKULBNASI_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OKULBNASI_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OKULBNASI_8.addFeatures(features_OKULBNASI_8);
var lyr_OKULBNASI_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OKULBNASI_8, 
                style: style_OKULBNASI_8,
                popuplayertitle: 'OKUL BİNASI',
                interactive: true,
                title: '<img src="styles/legend/OKULBNASI_8.png" /> OKUL BİNASI'
            });
var format_MEZARLIK_9 = new ol.format.GeoJSON();
var features_MEZARLIK_9 = format_MEZARLIK_9.readFeatures(json_MEZARLIK_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MEZARLIK_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MEZARLIK_9.addFeatures(features_MEZARLIK_9);
var lyr_MEZARLIK_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MEZARLIK_9, 
                style: style_MEZARLIK_9,
                popuplayertitle: 'MEZARLIK',
                interactive: true,
                title: '<img src="styles/legend/MEZARLIK_9.png" /> MEZARLIK'
            });
var format_CAM_10 = new ol.format.GeoJSON();
var features_CAM_10 = format_CAM_10.readFeatures(json_CAM_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CAM_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CAM_10.addFeatures(features_CAM_10);
var lyr_CAM_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CAM_10, 
                style: style_CAM_10,
                popuplayertitle: 'CAMİ',
                interactive: true,
                title: '<img src="styles/legend/CAM_10.png" /> CAMİ'
            });
var format_MUHTARLIKBNALARI_11 = new ol.format.GeoJSON();
var features_MUHTARLIKBNALARI_11 = format_MUHTARLIKBNALARI_11.readFeatures(json_MUHTARLIKBNALARI_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MUHTARLIKBNALARI_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MUHTARLIKBNALARI_11.addFeatures(features_MUHTARLIKBNALARI_11);
var lyr_MUHTARLIKBNALARI_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MUHTARLIKBNALARI_11, 
                style: style_MUHTARLIKBNALARI_11,
                popuplayertitle: 'MUHTARLIK BİNALARI',
                interactive: true,
                title: '<img src="styles/legend/MUHTARLIKBNALARI_11.png" /> MUHTARLIK BİNALARI'
            });
var format_aliaga_parseltmparseller__parseller_12 = new ol.format.GeoJSON();
var features_aliaga_parseltmparseller__parseller_12 = format_aliaga_parseltmparseller__parseller_12.readFeatures(json_aliaga_parseltmparseller__parseller_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_aliaga_parseltmparseller__parseller_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aliaga_parseltmparseller__parseller_12.addFeatures(features_aliaga_parseltmparseller__parseller_12);
var lyr_aliaga_parseltmparseller__parseller_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aliaga_parseltmparseller__parseller_12,
maxResolution:1.4002233076130983,
 
                style: style_aliaga_parseltmparseller__parseller_12,
                popuplayertitle: 'PARSEL',
                interactive: true,
                title: '<img src="styles/legend/aliaga_parseltmparseller__parseller_12.png" /> PARSELLER'
            });
var format_SAHL_13 = new ol.format.GeoJSON();
var features_SAHL_13 = format_SAHL_13.readFeatures(json_SAHL_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SAHL_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SAHL_13.addFeatures(features_SAHL_13);
cluster_SAHL_13 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_SAHL_13
});
var lyr_SAHL_13 = new ol.layer.Vector({
                declutter: false,
                source:cluster_SAHL_13, 
                style: style_SAHL_13,
                popuplayertitle: 'SAHİL',
                interactive: true,
                title: '<img src="styles/legend/SAHL_13.png" /> SAHİL'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_LCESINIR_1.setVisible(true);lyr_AKABISakbis_kml__mahalle_sinirlari_2.setVisible(true);lyr_SALIKOCAI_3.setVisible(true);lyr_yol_ayrilmisyol_alanlari_turef_4.setVisible(true);lyr_SPORALANI_5.setVisible(true);lyr_OYUNPARKIVEYELALAN_6.setVisible(true);lyr_SOSYALTESSALANI_7.setVisible(true);lyr_OKULBNASI_8.setVisible(true);lyr_MEZARLIK_9.setVisible(true);lyr_CAM_10.setVisible(true);lyr_MUHTARLIKBNALARI_11.setVisible(true);lyr_aliaga_parseltmparseller__parseller_12.setVisible(true);lyr_SAHL_13.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_LCESINIR_1,lyr_AKABISakbis_kml__mahalle_sinirlari_2,lyr_SALIKOCAI_3,lyr_yol_ayrilmisyol_alanlari_turef_4,lyr_SPORALANI_5,lyr_OYUNPARKIVEYELALAN_6,lyr_SOSYALTESSALANI_7,lyr_OKULBNASI_8,lyr_MEZARLIK_9,lyr_CAM_10,lyr_MUHTARLIKBNALARI_11,lyr_aliaga_parseltmparseller__parseller_12,lyr_SAHL_13];
lyr_LCESINIR_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_AKABISakbis_kml__mahalle_sinirlari_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Mahalle Adı', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'nüfus': 'Nüfus', 'Muhtar adı': 'Muhtar', 'muhtar_tel': 'Telefon', 'yüz_ölçümü': 'Yüz Ölçümü (km²)', 'auxiliary_storage_labeling_show': 'auxiliary_storage_labeling_show', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', 'auxiliary_storage_labeling_labelrotation': 'auxiliary_storage_labeling_labelrotation', 'auxiliary_storage_labeling_family': 'auxiliary_storage_labeling_family', 'auxiliary_storage_labeling_fontstyle': 'auxiliary_storage_labeling_fontstyle', 'auxiliary_storage_labeling_size': 'auxiliary_storage_labeling_size', 'auxiliary_storage_labeling_bold': 'auxiliary_storage_labeling_bold', 'auxiliary_storage_labeling_italic': 'auxiliary_storage_labeling_italic', 'auxiliary_storage_labeling_underline': 'auxiliary_storage_labeling_underline', 'auxiliary_storage_labeling_color': 'auxiliary_storage_labeling_color', 'auxiliary_storage_labeling_strikeout': 'auxiliary_storage_labeling_strikeout', 'auxiliary_storage_labeling_multilinealignment': 'auxiliary_storage_labeling_multilinealignment', 'auxiliary_storage_labeling_buffersize': 'auxiliary_storage_labeling_buffersize', 'auxiliary_storage_labeling_buffercolor': 'auxiliary_storage_labeling_buffercolor', 'auxiliary_storage_labeling_bufferdraw': 'auxiliary_storage_labeling_bufferdraw', 'auxiliary_storage_labeling_labeldistance': 'auxiliary_storage_labeling_labeldistance', 'auxiliary_storage_labeling_hali': 'auxiliary_storage_labeling_hali', 'auxiliary_storage_labeling_vali': 'auxiliary_storage_labeling_vali', 'auxiliary_storage_labeling_scalevisibility': 'auxiliary_storage_labeling_scalevisibility', 'auxiliary_storage_labeling_minscale': 'auxiliary_storage_labeling_minscale', 'auxiliary_storage_labeling_maxscale': 'auxiliary_storage_labeling_maxscale', 'auxiliary_storage_labeling_alwaysshow': 'auxiliary_storage_labeling_alwaysshow', 'auxiliary_storage_labeling_calloutdraw': 'auxiliary_storage_labeling_calloutdraw', 'auxiliary_storage_labeling_labelallparts': 'auxiliary_storage_labeling_labelallparts', });
lyr_SALIKOCAI_3.set('fieldAliases', {'fid': 'fid', });
lyr_yol_ayrilmisyol_alanlari_turef_4.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'name': 'name', 'genislik_m': 'genislik_m', 'alan_m2': 'alan_m2', 'yol_tipi': 'yol_tipi', 'yol_kaplamasi': 'yol_kaplamasi', });
lyr_SPORALANI_5.set('fieldAliases', {'fid': 'fid', });
lyr_OYUNPARKIVEYELALAN_6.set('fieldAliases', {'fid': 'fid', });
lyr_SOSYALTESSALANI_7.set('fieldAliases', {'fid': 'fid', });
lyr_OKULBNASI_8.set('fieldAliases', {'fid': 'fid', });
lyr_MEZARLIK_9.set('fieldAliases', {'fid': 'fid', });
lyr_CAM_10.set('fieldAliases', {'fid': 'fid', 'MAHALLE': 'MAHALLE', 'CAMİ LİSTE': 'CAMİ LİSTE', });
lyr_MUHTARLIKBNALARI_11.set('fieldAliases', {'fid': 'fid', 'mahalle': 'mahalle', 'muhtar_adı': 'muhtar_adı', 'telefon': 'telefon', 'adres': 'adres', });
lyr_aliaga_parseltmparseller__parseller_12.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'parsel_no': 'PARSELNO', 'ada_no': 'ADA NO', 'alan_m2': 'ALAN', });
lyr_SAHL_13.set('fieldAliases', {'fid': 'fid', });
lyr_LCESINIR_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_AKABISakbis_kml__mahalle_sinirlari_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'nüfus': 'Range', 'Muhtar adı': 'TextEdit', 'muhtar_tel': 'TextEdit', 'yüz_ölçümü': 'TextEdit', 'auxiliary_storage_labeling_show': 'Hidden', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': 'TextEdit', 'auxiliary_storage_labeling_lineanchorclipping': 'TextEdit', 'auxiliary_storage_labeling_lineanchortype': 'TextEdit', 'auxiliary_storage_labeling_lineanchortextpoint': 'TextEdit', 'auxiliary_storage_labeling_labelrotation': 'Hidden', 'auxiliary_storage_labeling_family': 'Hidden', 'auxiliary_storage_labeling_fontstyle': 'Hidden', 'auxiliary_storage_labeling_size': 'Hidden', 'auxiliary_storage_labeling_bold': 'Hidden', 'auxiliary_storage_labeling_italic': 'Hidden', 'auxiliary_storage_labeling_underline': 'Hidden', 'auxiliary_storage_labeling_color': 'Hidden', 'auxiliary_storage_labeling_strikeout': 'Hidden', 'auxiliary_storage_labeling_multilinealignment': 'Hidden', 'auxiliary_storage_labeling_buffersize': 'Hidden', 'auxiliary_storage_labeling_buffercolor': 'Hidden', 'auxiliary_storage_labeling_bufferdraw': 'Hidden', 'auxiliary_storage_labeling_labeldistance': 'Hidden', 'auxiliary_storage_labeling_hali': 'Hidden', 'auxiliary_storage_labeling_vali': 'Hidden', 'auxiliary_storage_labeling_scalevisibility': 'Hidden', 'auxiliary_storage_labeling_minscale': 'Hidden', 'auxiliary_storage_labeling_maxscale': 'Hidden', 'auxiliary_storage_labeling_alwaysshow': 'Hidden', 'auxiliary_storage_labeling_calloutdraw': 'Hidden', 'auxiliary_storage_labeling_labelallparts': 'Hidden', });
lyr_SALIKOCAI_3.set('fieldImages', {'fid': 'TextEdit', });
lyr_yol_ayrilmisyol_alanlari_turef_4.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'name': 'TextEdit', 'genislik_m': 'TextEdit', 'alan_m2': 'TextEdit', 'yol_tipi': 'TextEdit', 'yol_kaplamasi': 'TextEdit', });
lyr_SPORALANI_5.set('fieldImages', {'fid': 'TextEdit', });
lyr_OYUNPARKIVEYELALAN_6.set('fieldImages', {'fid': 'TextEdit', });
lyr_SOSYALTESSALANI_7.set('fieldImages', {'fid': 'TextEdit', });
lyr_OKULBNASI_8.set('fieldImages', {'fid': 'TextEdit', });
lyr_MEZARLIK_9.set('fieldImages', {'fid': 'TextEdit', });
lyr_CAM_10.set('fieldImages', {'fid': 'TextEdit', 'MAHALLE': 'TextEdit', 'CAMİ LİSTE': 'TextEdit', });
lyr_MUHTARLIKBNALARI_11.set('fieldImages', {'fid': 'TextEdit', 'mahalle': 'TextEdit', 'muhtar_adı': 'TextEdit', 'telefon': 'TextEdit', 'adres': 'TextEdit', });
lyr_aliaga_parseltmparseller__parseller_12.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'parsel_no': 'TextEdit', 'ada_no': 'TextEdit', 'alan_m2': 'TextEdit', });
lyr_SAHL_13.set('fieldImages', {'fid': 'TextEdit', });
lyr_LCESINIR_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_AKABISakbis_kml__mahalle_sinirlari_2.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'inline label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'nüfus': 'inline label - always visible', 'Muhtar adı': 'hidden field', 'muhtar_tel': 'hidden field', 'yüz_ölçümü': 'inline label - always visible', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_SALIKOCAI_3.set('fieldLabels', {'fid': 'hidden field', });
lyr_yol_ayrilmisyol_alanlari_turef_4.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'name': 'no label', 'genislik_m': 'no label', 'alan_m2': 'no label', 'yol_tipi': 'no label', 'yol_kaplamasi': 'no label', });
lyr_SPORALANI_5.set('fieldLabels', {'fid': 'hidden field', });
lyr_OYUNPARKIVEYELALAN_6.set('fieldLabels', {'fid': 'hidden field', });
lyr_SOSYALTESSALANI_7.set('fieldLabels', {'fid': 'hidden field', });
lyr_OKULBNASI_8.set('fieldLabels', {'fid': 'hidden field', });
lyr_MEZARLIK_9.set('fieldLabels', {'fid': 'hidden field', });
lyr_CAM_10.set('fieldLabels', {'fid': 'no label', 'MAHALLE': 'no label', 'CAMİ LİSTE': 'inline label - always visible', });
lyr_MUHTARLIKBNALARI_11.set('fieldLabels', {'fid': 'inline label - always visible', 'mahalle': 'inline label - always visible', 'muhtar_adı': 'inline label - always visible', 'telefon': 'inline label - always visible', 'adres': 'inline label - always visible', });
lyr_aliaga_parseltmparseller__parseller_12.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'hidden field', 'parsel_no': 'inline label - always visible', 'ada_no': 'inline label - always visible', 'alan_m2': 'inline label - always visible', });
lyr_SAHL_13.set('fieldLabels', {'fid': 'hidden field', });
lyr_SAHL_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});