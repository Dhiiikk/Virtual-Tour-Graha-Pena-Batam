(function(){
    var script = {
 "start": "this.init(); this.syncPlaylists([this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2_playlist,this.mainPlayList]); this.playList_5ABB7504_4F0D_3A8F_41CC_3BF0D65D3F6F.set('selectedIndex', 0); this.playList_5ABB3504_4F0D_3A8F_41C8_08D5555A5338.set('selectedIndex', 0); this.playList_5ABB1504_4F0D_3A8F_41A0_E4F86B6D4C38.set('selectedIndex', 0)",
 "layout": "absolute",
 "paddingLeft": 0,
 "children": [
  "this.MainViewer",
  "this.Container_CE74C697_D2F5_BE44_41AF_3B0EDF27AF50",
  "this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2",
  "this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765",
  "this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D",
  "this.IconButton_5EF588D1_4AD2_80C7_41CF_F95CA7CCEF54",
  "this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B",
  "this.Container_169B519C_0274_039B_414A_050E9DAE8600",
  "this.Container_57776368_45F3_BF19_41CB_FB214540E552"
 ],
 "scrollBarOpacity": 0.5,
 "id": "rootPlayer",
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "height": "100%",
 "borderRadius": 0,
 "minWidth": 20,
 "overflow": "visible",
 "desktopMipmappingEnabled": false,
 "propagateClick": false,
 "backgroundPreloadEnabled": true,
 "verticalAlign": "top",
 "definitions": [{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563D35A0_45D0_5B09_41AF_8A375239D1BC",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_5936571E_4F0D_26B8_41BE_18D28A200D63",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59EBC7DB_4F0D_25B9_41CF_403FFC2AC87D",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_camera",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55700546_4F0D_3A8B_41C3_5829701E8DD1",
 "automaticRotationSpeed": 0
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/photo_58295DF3_4670_6B0F_41D0_0E2DB4FA7DCC_t.png",
 "id": "photo_58295DF3_4670_6B0F_41D0_0E2DB4FA7DCC",
 "width": 844,
 "label": "Cover 2",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_58295DF3_4670_6B0F_41D0_0E2DB4FA7DCC.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1003
},
{
 "thumbnailUrl": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_t.jpg",
 "label": "2",
 "id": "panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_7DA57ADE_6582_FF6D_41D2_CE3C0195DE62",
  "this.overlay_7D4DEF9F_6583_75EB_41C0_496A83571A48",
  "this.overlay_7D8BC6E5_6582_B75F_41D2_2F7BA3155188"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37D1ADC_E13F_0E47_41E4_3D191EBA98B8",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A14829_4F0D_2A99_4192_30F20284C8B8",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_575B23CF_4AF3_80DB_41C2_B11AF730C174",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_6_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_6",
 "width": 1080,
 "label": "Pena Hall (7)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_6.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 722
},
{
 "thumbnailUrl": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_t.jpg",
 "label": "14",
 "id": "panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_C7A718A8_D212_924C_41A2_3547B5E01D03",
  "this.overlay_CB6F163B_D216_9E4C_41E4_29C12180E238",
  "this.overlay_C7BBE121_D213_927C_41E5_8805DCC6E683"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567CDF96_45D0_E709_41B2_7E5577F70A7A",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED4AB3_E12B_0EC1_4195_89F309780550",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEEDAB3_E12B_0EC1_41C0_B45F3D871956",
 "duration": 1000
},
{
 "class": "PhotoAlbumPlayer",
 "viewerArea": "this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E",
 "id": "ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1EPhotoAlbumPlayer",
 "buttonPrevious": [
  "this.IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1",
  "this.IconButton_169A119C_0274_039B_4175_598273203FBC"
 ],
 "buttonNext": [
  "this.IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127",
  "this.IconButton_169BF19C_0274_039B_4179_D1940808CC32"
 ]
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59391733_4F0D_2689_41C4_4776073AFABF"
},
{
 "class": "PlayList",
 "items": [
  {
   "begin": "this.loopAlbum(this.playList_5ABB7504_4F0D_3A8F_41CC_3BF0D65D3F6F, 0)",
   "class": "PhotoAlbumPlayListItem",
   "media": "this.album_5C1FEA53_4650_E90F_41C9_B76A98D2BA98",
   "player": "this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1EPhotoAlbumPlayer"
  }
 ],
 "id": "playList_5ABB7504_4F0D_3A8F_41CC_3BF0D65D3F6F"
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -179,
  "pitch": 0
 },
 "id": "camera_591FA798_4F0D_2587_4195_C20DAD93BA3A",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_575C33CF_4AF3_80DB_41C3_1E768703CD28",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/photo_0DF6FD06_0234_0077_4144_EB34EBDD5568_t.png",
 "id": "photo_0DF6FD06_0234_0077_4144_EB34EBDD5568",
 "width": 1080,
 "label": "6",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_0DF6FD06_0234_0077_4144_EB34EBDD5568.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1070
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A0B828_4F0D_2A87_41A1_B01F758D8AB4",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A1882B_4F0D_2A98_4178_7FC9FCC662B4",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_545E6680_4F0D_2788_41B4_4EDD33C4A117",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF181E_4F0D_2AB8_41CB_159005A28CC7",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_t.jpg",
 "label": "First Scene",
 "id": "panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_74B94B68_658E_9AA0_41B2_7736A5B41F14",
  "this.overlay_7573EAA6_658F_BBA0_416C_0D7C5ECAA43A",
  "this.overlay_EE1D1250_E0EB_3E5F_41C2_C8F73F760C4D",
  "this.overlay_EE1CA250_E0EB_3E40_41E2_F24A3C6B5195",
  "this.overlay_F0D1019E_E0F5_3AC0_41BB_B045EC778708",
  "this.overlay_F0D1119E_E0F5_3AC0_41D4_DC895B12A985"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_575B63CE_4AF3_80DD_41BA_1D29C061E414",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55F1D5D7_4F0D_2588_41CA_D826C751C1A1",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A1082A_4F0D_2A9B_4187_2053461FF3A7",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125B4BF7_06DA_3AAF_416B_3CF20A04620A",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E7254DA_06DE_EEE1_4191_FD03F18178F0",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F32E041B_D212_B24C_41D6_830E68D31484",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55CB760E_4F0D_2698_41D0_7D326C07C269",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59CA5802_4F0D_2A8B_41D2_EFEF7F653C36",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3F831_4F0D_2A88_41C4_4DB86EB54CD2",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E49DCCE_4AB2_80DD_41BC_9F60B8860061",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F3731ADA_E13F_0E40_41EB_F48AF0382388",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_t.jpg",
 "label": "9",
 "id": "panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FE921A0_6585_69A0_41D4_26752AF7513C",
   "class": "AdjacentPanorama",
   "yaw": -91.07,
   "distance": 1,
   "backwardYaw": 1
  },
  {
   "panorama": "this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_76FDBFBD_6586_99A0_41C2_543AA0EEB777",
  "this.overlay_761346BF_6585_EBA0_419E_DB49C74F5270"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_1255CBFF_06DA_3A9F_418C_CA938A27D67A",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3382E_4F0D_2A98_41B5_34750B9FEC21",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF581D_4F0D_2AB8_41CE_4864B1B9E0DE",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_554AD58F_4F0D_2598_41C0_D65A29A9D83D",
 "automaticRotationSpeed": 0
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_9_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_9",
 "width": 1080,
 "label": "Pena Hall (10)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_9.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 722
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125ADBF9_06DA_3AA2_4197_E1F39E7BA3ED",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "linear",
 "id": "effect_5996DEDE_4A4E_80FD_41C7_B95A1F586922",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_599F3FCF_4A55_80DB_415D_312C1AFAD1AF",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2D82F_4F0D_2A98_4180_BED2CB1076A2",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEEEAB2_E12B_0EC0_41CF_9B7E37398740",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED3AB1_E12B_0EC0_41D3_1971776BFF5C",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_camera"
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2082F_4F0D_2A98_41D2_E5F19153A0A3",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A38832_4F0D_2A88_41C6_81249F69EDED",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37CBADC_E13F_0E47_41DA_B78B3E1B1C2B",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125AFBFD_06DA_3AA2_4167_3E34D8822DDF",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEDCAB2_E12B_0EC0_41DA_B5E196F6937C",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E4E8CCC_4AB2_80DD_41C4_086FFB6F687D",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/photo_120BEEBD_0234_0195_4167_53A59D5A008E_t.png",
 "id": "photo_120BEEBD_0234_0195_4167_53A59D5A008E",
 "width": 1080,
 "label": "7",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_120BEEBD_0234_0195_4167_53A59D5A008E.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1079
},
{
 "thumbnailUrl": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_t.jpg",
 "label": "Ballroom",
 "id": "panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_74C516BA_658D_6BA0_41CD_40E7EA69E600",
  "this.overlay_6AE0D3B5_6583_E9A0_41D8_F8C895ACA462",
  "this.overlay_6A00E7A8_6582_A9A0_41CD_F635F09BCDC3"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A28830_4F0D_2A88_41C6_2985254A62A9",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A5E836_4F0D_2A8B_41CA_0C56617185D9",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_14982CAB_0625_3052_4185_26C0A2DE6B4A",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_t.jpg",
 "label": "3",
 "id": "panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_72EDD183_66E2_7748_41C1_D3C61BD2B365",
  "this.overlay_7316F2E2_66E5_DACB_41D0_91CBAB118D7C",
  "this.overlay_72D516A5_66E2_5D49_41D1_A134FF6E6400"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37D6ADC_E13F_0E47_41DB_0FBCCFDBBBFD",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E75A4DF_06DE_EE9F_411D_4167B78C0128",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_t.jpg",
 "label": "Untitled design",
 "id": "panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_C734A7A2_D26E_75AE_41E9_BEDDD41F0C64",
  "this.overlay_C780CDD8_D26E_F59B_41A1_28485AB0D236"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "thumbnailUrl": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_t.jpg",
 "label": "4",
 "id": "panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_DD1ADA92_D215_9E6F_41DC_0ABB306EB8D6",
  "this.overlay_DDCFCA5E_D212_BE96_41DD_769D307C30F0"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F3726ADC_E13F_0E47_41EB_2A95E9CD7216",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2282C_4F0D_2A98_41CF_9DAB084446C2",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A02823_4F0D_2A88_41D0_3690F722117E",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125BEBFB_06DA_3AA7_4184_94150F6278B7",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_599FCFCF_4A55_80DB_41CE_B956FB494F7A",
 "duration": 1000
},
{
 "class": "PlayList",
 "items": [
  {
   "media": "this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD",
   "end": "this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_F32EA41A_D212_B24C_41C5_8BAC5105DDAC, 'hideEffect', false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_F32E041B_D212_B24C_41D6_830E68D31484, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_6CED54F9_46D0_DAFB_41CC_BA81B86CF356, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_59A4F834_4F0D_2A8F_41BF_5343890CABDE, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A4C835_4F0D_2A89_419F_639E11F97F29, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B2BF6_06DA_3AA1_418B_0564EEC27BDC, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A49835_4F0D_2A89_41A8_31A4EE077101, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B4BF7_06DA_3AAF_416B_3CF20A04620A, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); if(this.existsKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')){ if(this.getKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')) { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true, -1, this.effect_59A48835_4F0D_2A89_41A3_C111A7025689, 'showEffect', false); } else { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, -1, this.effect_14916CA7_0625_3052_418A_1384CDE22CAB, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B'); if(this.existsKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')){ if(this.getKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')) { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true, -1, this.effect_59A56835_4F0D_2A89_41C3_349210B47DAB, 'showEffect', false); } else { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_1492BCA7_0625_3051_4182_6AA83C6D50E0, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600'); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567CAF96_45D0_E709_41C3_DF4887A24140, 'hideEffect', false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563D05A0_45D0_5B09_41B7_59BDB22E1C32, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600', this.Container_169B519C_0274_039B_414A_050E9DAE8600.get('visible')); this.registerKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B', this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B.get('visible')); this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2_playlist, 0, 1); this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false); this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_F32EB41A_D212_B24C_41C9_9D6D07FBCFFE, 'hideEffect', false); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_F32E441A_D212_B24C_41E1_CD935252C4C0, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_6CED54F9_46D0_DAFB_41CC_BA81B86CF356, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B2BF6_06DA_3AA1_418B_0564EEC27BDC, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B4BF7_06DA_3AAF_416B_3CF20A04620A, 'hideEffect', false); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false); this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, -1, this.effect_14916CA7_0625_3052_418A_1384CDE22CAB, 'hideEffect', false); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false); this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_1492BCA7_0625_3051_4182_6AA83C6D50E0, 'hideEffect', false); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567C8F96_45D0_E709_41C6_A13D8F6DC534, 'hideEffect', false); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563CF5A0_45D0_5B09_41BD_128AB0B42F28, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_camera",
   "start": "this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, true); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true)"
  },
  {
   "media": "this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37CEADD_E13F_0E41_41E4_CF4CB0D1432C, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A51836_4F0D_2A8B_41CE_CF71A1B68375, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E481CD1_4AB2_80C7_41C9_1C7D36DE64FC, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A5E836_4F0D_2A8B_41CA_0C56617185D9, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_1255DC02_06DA_3D61_4173_EE158321AE29, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A5C836_4F0D_2A8B_41BA_321F44954A5A, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_1255FC02_06DA_3D66_4174_C317FE09EAA8, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2_playlist, 1, 0); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F37CCADC_E13F_0E40_41E2_BF3CDEFB99FF, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E481CD1_4AB2_80C7_41C9_1C7D36DE64FC, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_1255DC02_06DA_3D61_4173_EE158321AE29, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_1255FC02_06DA_3D66_4174_C317FE09EAA8, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  }
 ],
 "id": "ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2_playlist"
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_2_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_2",
 "width": 1080,
 "label": "Pena Hall (3)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_2.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1077
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2882D_4F0D_2A98_41C1_25DDA6D4CFC3",
 "duration": 1000
},
{
 "class": "PlayList",
 "items": [
  {
   "begin": "this.loopAlbum(this.playList_5ABB3504_4F0D_3A8F_41C8_08D5555A5338, 0)",
   "class": "PhotoAlbumPlayListItem",
   "media": "this.album_1310ED64_0234_00AB_4177_923E34C9D7A2",
   "player": "this.ViewerAreaLabeled_0F3AAAE5_01D4_01B5_4176_9B8394942E94PhotoAlbumPlayer"
  }
 ],
 "id": "playList_5ABB3504_4F0D_3A8F_41C8_08D5555A5338"
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125A0C00_06DA_3D62_4194_67C20E9E8AC0",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/photo_12D9BA85_0234_0075_4154_BB125A4EBA30_t.png",
 "id": "photo_12D9BA85_0234_0075_4154_BB125A4EBA30",
 "width": 1080,
 "label": "4",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_12D9BA85_0234_0075_4154_BB125A4EBA30.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1079
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37D4ADC_E13F_0E47_41DC_5E20C17F6A23",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": -2.14,
  "pitch": 0
 },
 "id": "camera_59B4680F_4F0D_2A98_41D2_7E087037EC16",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125B2BF6_06DA_3AA1_418B_0564EEC27BDC",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_550205C8_4F0D_2598_41CB_1C9C0D25240B",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2082C_4F0D_2A98_41D2_C7C00ED7D7C8",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E7574DE_06DE_EEE1_4188_D158B31222E3",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEC0AB2_E12B_0EC0_41E1_F520AFFA84CF",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55B9A61D_4F0D_26B8_41CC_1A3AD32C3C3C",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125A4C01_06DA_3D63_4193_7CF6A44AE580",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF0821_4F0D_2A88_419F_CA0897FF95A0",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_7_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_7",
 "width": 1080,
 "label": "Pena Hall (8)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_7.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 722
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_592B476B_4F0D_2698_41D1_4669E54F70DB",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E0BA4E0_06DE_EEA1_4176_B0E56EBF4C30",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A45832_4F0D_2A88_41C7_E717FD503855",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125ACC00_06DA_3D61_419A_2378FF03C320",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_5539559D_4F0D_25B8_41D2_7939F868158B",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A42834_4F0D_2A8F_41D1_B889637154FC",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_5A9A8520_4F0D_3A87_41C3_2A0B614A1E16",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125A9BF9_06DA_3AA3_4184_8463794B7A67",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1310ED64_0234_00AB_4177_923E34C9D7A2_1_t.png",
 "id": "album_1310ED64_0234_00AB_4177_923E34C9D7A2_1",
 "width": 1080,
 "label": "2",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1310ED64_0234_00AB_4177_923E34C9D7A2_1.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1080
},
{
 "thumbnailUrl": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_t.jpg",
 "label": "15",
 "id": "panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_C576DC07_D21E_9245_41BD_78873B84BEB2",
  "this.overlay_C577A5C3_D21E_923C_41A7_A0F1122C5767"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E7364DA_06DE_EEE1_418A_F4341766A3AD",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_5B2CFFBF_4630_A777_41CA_724C5AAF4126",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59D5B7E8_4F0D_2598_41BA_B148DA5E881A",
 "automaticRotationSpeed": 0
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_10_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_10",
 "width": 1080,
 "label": "Pena Hall (11)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_10.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 720
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37CCADC_E13F_0E40_41E2_BF3CDEFB99FF",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/photo_120EBBE7_0234_07B5_4178_F873CECD4931_t.png",
 "id": "photo_120EBBE7_0234_07B5_4178_F873CECD4931",
 "width": 1080,
 "label": "5",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_120EBBE7_0234_07B5_4178_F873CECD4931.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1070
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55854646_4F0D_268B_41AC_1E7F353222DE",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37CBADC_E13F_0E40_41E8_50251F02A8DB",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A04822_4F0D_2A88_419E_C2EE23492E7F",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED3AB3_E12B_0EC1_4183_77F152D8E563",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_t.jpg",
 "label": "12",
 "id": "panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_C6CE7D0A_D212_9A7F_41E2_D9AC16AF6801",
  "this.overlay_C6DB68D9_D213_9B9D_41E3_5E82569C38ED",
  "this.overlay_C6D2E616_D212_9696_41D4_52045642ACD1"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2C82D_4F0D_2A98_41D1_A3AC71EC59A5",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF3821_4F0D_2A88_41CC_5C6EC119141D",
 "duration": 1000
},
{
 "class": "PhotoAlbum",
 "thumbnailUrl": "media/album_1310ED64_0234_00AB_4177_923E34C9D7A2_t.png",
 "playList": "this.album_1310ED64_0234_00AB_4177_923E34C9D7A2_AlbumPlayList",
 "label": "Ballroom",
 "id": "album_1310ED64_0234_00AB_4177_923E34C9D7A2"
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125B2BF8_06DA_3AA2_4171_C57A555D16D6",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37D5ADC_E13F_0E47_41BA_BA0E3377211C",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_14916CA7_0625_3052_418A_1384CDE22CAB",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_1_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_1",
 "width": 1080,
 "label": "Pena Hall (2)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_1.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 811
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BE481E_4F0D_2AB8_41A8_A592084F7BAA",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A13826_4F0D_2A8B_41A2_438BE354434D",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563C75A0_45D0_5B09_41A4_4D0E6902018D",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_6F7C19E3_46DF_AB0F_41B2_4F357F8A67AC",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E481CD1_4AB2_80C7_41C9_1C7D36DE64FC",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1662E893_0234_006D_4176_241F1B39815F",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A0B825_4F0D_2A89_41B8_D85DC07F25D9",
 "duration": 1000
},
{
 "class": "PhotoAlbumPlayer",
 "viewerArea": "this.ViewerAreaLabeled_0F3AAAE5_01D4_01B5_4176_9B8394942E94",
 "id": "ViewerAreaLabeled_0F3AAAE5_01D4_01B5_4176_9B8394942E94PhotoAlbumPlayer",
 "buttonPrevious": [
  "this.IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1",
  "this.IconButton_169A119C_0274_039B_4175_598273203FBC"
 ],
 "buttonNext": [
  "this.IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127",
  "this.IconButton_169BF19C_0274_039B_4179_D1940808CC32"
 ]
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A31831_4F0D_2A88_41D0_C02607C70211",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A0E828_4F0D_2A87_41D0_2A93D7462929",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_t.jpg",
 "label": "8",
 "id": "panorama_6FE921A0_6585_69A0_41D4_26752AF7513C",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE",
   "class": "AdjacentPanorama",
   "yaw": 1,
   "distance": 1,
   "backwardYaw": -91.07
  },
  {
   "panorama": "this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F",
   "class": "AdjacentPanorama",
   "yaw": 177.86,
   "distance": 1,
   "backwardYaw": -30.43
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_765295A4_6586_E9A0_41D5_122E225EABDA",
  "this.overlay_DC37420E_D21D_8E77_41BE_F59617726B7F"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_1492BCA7_0625_3051_4182_6AA83C6D50E0",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E49ECD0_4AB2_80C5_41C8_07070D6B137E",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEDDAB2_E12B_0EC0_41D4_A75DB7D8AB9A",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37D0ADC_E13F_0E40_41C7_AFB4B2EEF981",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_5596B639_4F0D_26F9_41D3_4E3F37E50151",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55A8162A_4F0D_269B_41CC_5B41D68A5B60",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563D25A0_45D0_5B09_41C0_CEBF6CDB3727",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_t.jpg",
 "label": "Pena Hall",
 "id": "panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_C2DE861B_D233_969D_41D4_4EDF3B95B0D6",
  "this.overlay_C3937EDF_D232_B796_41DF_F1F16D50D073"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E480CCF_4AB2_80DB_41CE_1EC5B6728B14",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125A7C01_06DA_3D62_4182_27C5779E05E2",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563D05A0_45D0_5B09_41B7_59BDB22E1C32",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55DCC601_4F0D_2689_41B2_7E1B29377034",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A35830_4F0D_2A88_41CD_8B08FD48E474",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED5AB3_E12B_0EC1_41D4_8C1AEB57210B",
 "duration": 1000
},
{
 "hfovMax": 130,
 "class": "Panorama",
 "thumbnailUrl": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_t.jpg",
 "id": "panorama_500160A1_4AFD_9F47_41C1_A20B74F33881",
 "hfovMin": "120%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "tags": "ondemand",
      "colCount": 3,
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "tags": "ondemand",
      "colCount": 3,
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "tags": "ondemand",
      "colCount": 3,
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "tags": "ondemand",
      "colCount": 3,
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "tags": "ondemand",
      "colCount": 3,
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 3,
      "tags": "ondemand",
      "colCount": 3,
      "width": 1536,
      "height": 1536
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "hfov": 360,
 "label": "Main Menu",
 "vfov": 180,
 "partial": false,
 "pitch": 0
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/photo_12AF3944_0234_00EB_417B_5933712B1D28_t.png",
 "id": "photo_12AF3944_0234_00EB_417B_5933712B1D28",
 "width": 1080,
 "label": "3",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_12AF3944_0234_00EB_417B_5933712B1D28.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1080
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125B0BF8_06DA_3AA1_4179_2F67BC1D41E0",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125A6BFE_06DA_3AA1_4175_BCB63803349E",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEEFAB2_E12B_0EC0_41A8_981D5B622F16",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A49835_4F0D_2A89_41A8_31A4EE077101",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_575C73CF_4AF3_80DB_4192_DF5FE18C4D32",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567C8F96_45D0_E709_41C6_A13D8F6DC534",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59BE381C_4F0D_2AB8_41D0_6119A7E36390",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A32831_4F0D_2A88_41D2_C71FE26A77B7",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED1AB3_E12B_0EC1_41E6_E62D9D36F4CB",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37DDADC_E13F_0E40_41E0_3125EBBD2E7C",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BE9820_4F0D_2A88_41B4_1789812A51D6",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A5C836_4F0D_2A8B_41BA_321F44954A5A",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BFB822_4F0D_2A88_41C2_F78688645E80",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED0AB2_E12B_0EC3_41EB_A88070654E84",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED4AB2_E12B_0EC3_41D9_B1EFCDDC1A93",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37CEADD_E13F_0E41_41E4_CF4CB0D1432C",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37DBADC_E13F_0E47_41E8_3A2E8A997DBE",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A48835_4F0D_2A89_41A3_C111A7025689",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEDEAB2_E12B_0EC3_41DE_6BD762BB7E01",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567CFF96_45D0_E709_41B7_CE494BC1AC6A",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125B4BF8_06DA_3AA2_4189_A856C1D23F9D",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3D82E_4F0D_2A98_41A1_3590B430FF55",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_3_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_3",
 "width": 1080,
 "label": "Pena Hall (4)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_3.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1077
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_16638893_0234_006D_4174_AF202DD64676",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3C832_4F0D_2A88_41BC_7C4512D400F8",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2E82C_4F0D_2A98_41BD_96BA6E2996A2",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_557BE554_4F0D_3A8F_41BF_E0EA4B040572",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_5B2C4FBE_4630_A779_41C2_265097E7FAFE",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A51836_4F0D_2A8B_41CE_CF71A1B68375",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEDAAB3_E12B_0EC0_41DD_12D323E42EEE",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A1F82A_4F0D_2A9B_41CE_301E84B2AD64",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125BABF6_06DA_3AA1_4184_B9A6B37F43D0",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125BEBF8_06DA_3AA1_419A_EECB7FE93B66",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563C259F_45D0_5B37_41BD_DBC7BCEABA37",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_575C83CF_4AF3_80DB_41AF_9B1DE062BE6B",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_1255FC02_06DA_3D66_4174_C317FE09EAA8",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2482B_4F0D_2A98_4198_43BF8E4B862A",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED0AB3_E12B_0EC1_41E9_C43CCCB6E3E4",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563CE5A0_45D0_5B09_41A6_D7959DC46016",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567D4F96_45D0_E709_41B8_1A9A239FD54F",
 "duration": 1000
},
{
 "automaticZoomSpeed": 0,
 "class": "PanoramaCamera",
 "manualZoomSpeed": 0,
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0,
  "hfov": 120
 },
 "id": "panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_camera",
 "automaticRotationSpeed": 0,
 "manualRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37D5ADC_E13F_0E40_41E8_CC14149352D1",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_544A21AA_45F0_7B19_4195_105485FED2D6",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BEA81D_4F0D_2AB8_41C2_8997C451BB61",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_t.jpg",
 "label": "1",
 "id": "panorama_6E08B698_6582_EA6F_4199_C26EF7D69670",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_70E77907_6585_BADB_419C_2F06F65469CB",
  "this.overlay_73ED2036_6585_AB3D_41C7_834F0F27BF27",
  "this.overlay_70F8F8A7_6587_9BDC_41D7_06BA1BCF4546",
  "this.overlay_729B0F97_6583_95FB_41D5_C4E7C4200074"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A4F834_4F0D_2A8F_41BF_5343890CABDE",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E4C2CC9_4AB2_80C7_41C1_C591F043218F",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125B6BF9_06DA_3AA3_419A_087F23F998B6",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_t.jpg",
 "label": "10",
 "id": "panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_7138D633_659D_B734_41D1_A71AA8CC9CD3",
  "this.overlay_71892BEB_659D_FD2B_41D8_CA2C095CFC8E",
  "this.overlay_711C4B70_6582_FD35_41BB_491137C51F55"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "PlayList",
 "items": [
  {
   "begin": "this.loopAlbum(this.playList_5ABB1504_4F0D_3A8F_41A0_E4F86B6D4C38, 0)",
   "class": "PhotoAlbumPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C",
   "player": "this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95PhotoAlbumPlayer"
  }
 ],
 "id": "playList_5ABB1504_4F0D_3A8F_41A0_E4F86B6D4C38"
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_camera",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_54612663_4F0D_2688_41CB_70E1967E385D",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125A3BFA_06DA_3AA6_4192_519F7CB6FEA8",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF4820_4F0D_2A88_41C0_3E02B61577DC",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_8_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_8",
 "width": 1080,
 "label": "Pena Hall (9)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_8.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 722
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A00828_4F0D_2A87_41B0_CF83D17992F9",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F32EB41A_D212_B24C_41C9_9D6D07FBCFFE",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/photo_120A419C_0234_039B_4168_E1AD18AAA74D_t.png",
 "id": "photo_120A419C_0234_039B_4168_E1AD18AAA74D",
 "width": 1080,
 "label": "9",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_120A419C_0234_039B_4168_E1AD18AAA74D.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1080
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37D6ADC_E13F_0E40_41D7_9B3B42D95EB8",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E7174DB_06DE_EEE7_4196_B1901E996C7C",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E4F0CCB_4AB2_80DB_41D1_44787443D2AC",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A36830_4F0D_2A88_41C4_E7A9AC50FA35",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E7744DC_06DE_EEE1_418C_28B05F9273F5",
 "duration": 1000
},
{
 "class": "PhotoAlbum",
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_t.png",
 "playList": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_AlbumPlayList",
 "label": "Photo Album Pena Hall (1)",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C"
},
{
 "class": "SlideInEffect",
 "easing": "quad_in",
 "id": "effect_15392E35_06DE_5DA3_4179_03670FD68F90",
 "from": "left",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3A832_4F0D_2A88_41CE_1FB9B3560CE9",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3F82E_4F0D_2A98_41D1_E918BB0015B8",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BEB81F_4F0D_2AB8_41AB_978CF852F4FD",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59E197CE_4F0D_2598_41AD_4DC6EA3FB719",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEC2AB2_E12B_0EC0_41E3_706BA75D1464",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2D82C_4F0D_2A98_41D2_1AE88FB70DFD",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E7064DB_06DE_EEE7_4195_A56DA0935432",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_593E1748_4F0D_2698_41C1_ADF4F4E27FFC",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F321341A_D212_B24C_41E9_29FA937E922D",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_camera",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_546F9671_4F0D_2688_41D1_8FD2F9079C9B",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_15B2BF64_025C_00AB_4167_B61CF414A012",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37DEADB_E13F_0E40_41E3_44F4ADB8F1AE",
 "duration": 1000
},
{
 "class": "PlayList",
 "items": [
  {
   "media": "this.panorama_500160A1_4AFD_9F47_41C1_A20B74F33881",
   "end": "if(this.existsKey('visibility_ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2')){ if(this.getKey('visibility_ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2')) { this.setComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, true, -1, this.effect_59BEC81D_4F0D_2AB8_41A7_8886BB412CBE, 'showEffect', false); } else { this.setComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, false, -1, this.effect_51983F07_4AF7_814B_41D2_43A5EEA662CB, 'hideEffect', false); } }; this.unregisterKey('visibility_ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2'); if(this.existsKey('visibility_Container_57776368_45F3_BF19_41CB_FB214540E552')){ if(this.getKey('visibility_Container_57776368_45F3_BF19_41CB_FB214540E552')) { this.setComponentVisibility(this.Container_57776368_45F3_BF19_41CB_FB214540E552, true, -1, this.effect_575B63CE_4AF3_80DD_41BA_1D29C061E414, 'showEffect', false); } else { this.setComponentVisibility(this.Container_57776368_45F3_BF19_41CB_FB214540E552, false, -1, this.effect_59BEA81D_4F0D_2AB8_41C2_8997C451BB61, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_57776368_45F3_BF19_41CB_FB214540E552'); if(this.existsKey('visibility_ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E')){ if(this.getKey('visibility_ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E')) { this.setComponentVisibility(this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E, true, -1, this.effect_575CC3CE_4AF3_80DD_41D1_23086BE34BE8, 'showEffect', false); } else { this.setComponentVisibility(this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E, false, -1, this.effect_59BF681D_4F0D_2AB8_4197_B2D6CC97A4D6, 'hideEffect', false); } }; this.unregisterKey('visibility_ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E'); if(this.existsKey('visibility_Label_56669FC4_45D0_E709_41CA_97A91230009F')){ if(this.getKey('visibility_Label_56669FC4_45D0_E709_41CA_97A91230009F')) { this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true, -1, this.effect_575C33CF_4AF3_80DB_41C3_1E768703CD28, 'showEffect', false); } else { this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_59BF581D_4F0D_2AB8_41CE_4864B1B9E0DE, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_56669FC4_45D0_E709_41CA_97A91230009F'); if(this.existsKey('visibility_Label_563B85C4_45D0_5B09_41CB_518A56160042')){ if(this.getKey('visibility_Label_563B85C4_45D0_5B09_41CB_518A56160042')) { this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true, -1, this.effect_575C73CF_4AF3_80DB_4192_DF5FE18C4D32, 'showEffect', false); } else { this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_59BF481D_4F0D_2AB8_41AE_8B0F5BC6F96B, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_563B85C4_45D0_5B09_41CB_518A56160042'); if(this.existsKey('visibility_HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C')){ if(this.getKey('visibility_HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C')) { this.setComponentVisibility(this.HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C, true, -1, this.effect_575B23CF_4AF3_80DB_41C2_B11AF730C174, 'showEffect', false); } else { this.setComponentVisibility(this.HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C, false, -1, this.effect_59BF281E_4F0D_2AB8_41D1_908D44A76DDE, 'hideEffect', false); } }; this.unregisterKey('visibility_HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C'); if(this.existsKey('visibility_Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92')){ if(this.getKey('visibility_Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92')) { this.setComponentVisibility(this.Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92, true, -1, this.effect_575C83CF_4AF3_80DB_41AF_9B1DE062BE6B, 'showEffect', false); } else { this.setComponentVisibility(this.Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92, false, -1, this.effect_59BF181E_4F0D_2AB8_41CB_159005A28CC7, 'hideEffect', false); } }; this.unregisterKey('visibility_Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92', this.Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92.get('visible')); this.registerKey('visibility_HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C', this.HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C.get('visible')); this.registerKey('visibility_Label_563B85C4_45D0_5B09_41CB_518A56160042', this.Label_563B85C4_45D0_5B09_41CB_518A56160042.get('visible')); this.registerKey('visibility_Label_56669FC4_45D0_E709_41CA_97A91230009F', this.Label_56669FC4_45D0_E709_41CA_97A91230009F.get('visible')); this.registerKey('visibility_ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E', this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E.get('visible')); this.registerKey('visibility_Container_57776368_45F3_BF19_41CB_FB214540E552', this.Container_57776368_45F3_BF19_41CB_FB214540E552.get('visible')); this.registerKey('visibility_ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2', this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2.get('visible')); this.setEndToItemIndex(this.mainPlayList, 0, 1); this.keepComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, false); this.setComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, false, -1, this.effect_51983F07_4AF7_814B_41D2_43A5EEA662CB, 'hideEffect', false); this.keepComponentVisibility(this.Container_57776368_45F3_BF19_41CB_FB214540E552, false); this.setComponentVisibility(this.Container_57776368_45F3_BF19_41CB_FB214540E552, true, -1, this.effect_575B63CE_4AF3_80DD_41BA_1D29C061E414, 'showEffect', false); this.keepComponentVisibility(this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E, false); this.setComponentVisibility(this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E, true, -1, this.effect_575CC3CE_4AF3_80DD_41D1_23086BE34BE8, 'showEffect', false); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true, -1, this.effect_575C33CF_4AF3_80DB_41C3_1E768703CD28, 'showEffect', false); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true, -1, this.effect_575C73CF_4AF3_80DB_4192_DF5FE18C4D32, 'showEffect', false); this.keepComponentVisibility(this.HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C, false); this.setComponentVisibility(this.HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C, true, -1, this.effect_575B23CF_4AF3_80DB_41C2_B11AF730C174, 'showEffect', false); this.keepComponentVisibility(this.Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92, false); this.setComponentVisibility(this.Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92, true, -1, this.effect_575C83CF_4AF3_80DB_41AF_9B1DE062BE6B, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_500160A1_4AFD_9F47_41C1_A20B74F33881_camera",
   "start": "this.keepComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, true); this.keepComponentVisibility(this.Container_57776368_45F3_BF19_41CB_FB214540E552, true); this.keepComponentVisibility(this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E, true); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true); this.keepComponentVisibility(this.HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C, true); this.keepComponentVisibility(this.Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92, true)"
  },
  "this.PanoramaPlayListItem_5AA7850A_4F0D_3A98_41C1_DDEF62EEB784",
  {
   "media": "this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD",
   "end": "this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_F32EA41A_D212_B24C_41C5_8BAC5105DDAC, 'hideEffect', false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_F32E041B_D212_B24C_41D6_830E68D31484, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_6CED54F9_46D0_DAFB_41CC_BA81B86CF356, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_59BF6820_4F0D_2A88_41C8_9C063CD7E5C1, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59BF4820_4F0D_2A88_41C0_3E02B61577DC, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B2BF6_06DA_3AA1_418B_0564EEC27BDC, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59BF3821_4F0D_2A88_41CC_5C6EC119141D, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B4BF7_06DA_3AAF_416B_3CF20A04620A, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); if(this.existsKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')){ if(this.getKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')) { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true, -1, this.effect_59BF0821_4F0D_2A88_419F_CA0897FF95A0, 'showEffect', false); } else { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, -1, this.effect_14916CA7_0625_3052_418A_1384CDE22CAB, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B'); if(this.existsKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')){ if(this.getKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')) { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true, -1, this.effect_59BFF821_4F0D_2A88_4190_37442373FA0D, 'showEffect', false); } else { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_1492BCA7_0625_3051_4182_6AA83C6D50E0, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600'); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567CAF96_45D0_E709_41C3_DF4887A24140, 'hideEffect', false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563D05A0_45D0_5B09_41B7_59BDB22E1C32, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600', this.Container_169B519C_0274_039B_414A_050E9DAE8600.get('visible')); this.registerKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B', this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B.get('visible')); this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 2, 3); this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false); this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_F32EB41A_D212_B24C_41C9_9D6D07FBCFFE, 'hideEffect', false); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_F32E441A_D212_B24C_41E1_CD935252C4C0, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_6CED54F9_46D0_DAFB_41CC_BA81B86CF356, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B2BF6_06DA_3AA1_418B_0564EEC27BDC, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B4BF7_06DA_3AAF_416B_3CF20A04620A, 'hideEffect', false); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false); this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, -1, this.effect_14916CA7_0625_3052_418A_1384CDE22CAB, 'hideEffect', false); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false); this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_1492BCA7_0625_3051_4182_6AA83C6D50E0, 'hideEffect', false); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567C8F96_45D0_E709_41C6_A13D8F6DC534, 'hideEffect', false); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563CF5A0_45D0_5B09_41BD_128AB0B42F28, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_camera",
   "start": "this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, true); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true)"
  },
  {
   "media": "this.panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F3731ADA_E13F_0E40_41EB_F48AF0382388, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59BFB822_4F0D_2A88_41C2_F78688645E80, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E427CBD_4AB2_80BF_41C6_910E19EC5C93, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59BFA822_4F0D_2A88_41C7_5E7E59385762, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125BABF7_06DA_3AAF_418B_EE7A56D409EB, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59BF8822_4F0D_2A88_41B7_0A991E0C7303, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125BCBF7_06DA_3AAF_4193_592D48640379, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 3, 4); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F373FADA_E13F_0E40_41E6_B7A748DE27AB, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E427CBD_4AB2_80BF_41C6_910E19EC5C93, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125BABF7_06DA_3AAF_418B_EE7A56D409EB, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125BCBF7_06DA_3AAF_4193_592D48640379, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F",
   "end": "this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_EEED0AB2_E12B_0EC3_41EB_A88070654E84, 'hideEffect', false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEED6AB2_E12B_0EC3_41E8_71A84804DC56, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A04822_4F0D_2A88_419E_C2EE23492E7F, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_6F7CD9E0_46DF_AB09_41A6_26CB689D34FE, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A02823_4F0D_2A88_41D0_3690F722117E, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125BEBF8_06DA_3AA1_419A_EECB7FE93B66, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A01823_4F0D_2A88_41D1_F173F55EC6FD, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B0BF8_06DA_3AA1_4179_2F67BC1D41E0, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567C5F95_45D0_E70B_41C6_CBF27709330B, 'hideEffect', false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563C35A0_45D0_5B09_41C9_B79DDD1A20A7, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 4, 5); this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false); this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_EEED3AB1_E12B_0EC0_41D3_1971776BFF5C, 'hideEffect', false); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEED1AB2_E12B_0EC3_41D7_8CBDBBE0EFF4, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_6F7CD9E0_46DF_AB09_41A6_26CB689D34FE, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125BEBF8_06DA_3AA1_419A_EECB7FE93B66, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B0BF8_06DA_3AA1_4179_2F67BC1D41E0, 'hideEffect', false); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567C4F95_45D0_E70B_41BC_CA339030D611, 'hideEffect', false); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563C259F_45D0_5B37_41BD_DBC7BCEABA37, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_camera",
   "start": "this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, true); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true)"
  },
  {
   "media": "this.panorama_6FE921A0_6585_69A0_41D4_26752AF7513C",
   "end": "this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_EEEDAAB2_E12B_0EC3_41DF_C1A6CA424F77, 'hideEffect', false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEED9AB2_E12B_0EC3_41E2_1C73325C3D3B, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A0D825_4F0D_2A89_41B6_E179A01AE78B, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_6F7C19E3_46DF_AB0F_41B2_4F357F8A67AC, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A0B825_4F0D_2A89_41B8_D85DC07F25D9, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B2BF8_06DA_3AA2_4171_C57A555D16D6, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A09825_4F0D_2A89_41AF_2CF0EFF87003, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B4BF8_06DA_3AA2_4189_A856C1D23F9D, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567C2F95_45D0_E70B_41C7_28CF1DF85F01, 'hideEffect', false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563C75A0_45D0_5B09_41A4_4D0E6902018D, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 5, 6); this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false); this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_EEED4AB2_E12B_0EC3_41D9_B1EFCDDC1A93, 'hideEffect', false); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEED8AB2_E12B_0EC3_41B8_89EC6726E4B6, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_6F7C19E3_46DF_AB0F_41B2_4F357F8A67AC, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B2BF8_06DA_3AA2_4171_C57A555D16D6, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B4BF8_06DA_3AA2_4189_A856C1D23F9D, 'hideEffect', false); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567C1F95_45D0_E70B_41AE_C6AD3680EB59, 'hideEffect', false); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563C45A0_45D0_5B09_41B8_552B5B0F7F67, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_camera",
   "start": "this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, true); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true)"
  },
  {
   "media": "this.panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5",
   "end": "this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_EEEDCAB2_E12B_0EC0_41DA_B5E196F6937C, 'hideEffect', false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEEC2AB2_E12B_0EC0_41E3_706BA75D1464, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A14826_4F0D_2A8B_41C1_31AB9FC895D7, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E43CCC1_4AB2_80C7_41CE_85755C1DCA5B, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A13826_4F0D_2A8B_41A2_438BE354434D, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B6BF9_06DA_3AA3_419A_087F23F998B6, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A11826_4F0D_2A8B_41C1_613EF8223BAB, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125A9BF9_06DA_3AA3_4184_8463794B7A67, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567CFF96_45D0_E709_41B7_CE494BC1AC6A, 'hideEffect', false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563CE5A0_45D0_5B09_41A6_D7959DC46016, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 6, 7); this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false); this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_EEEDEAB2_E12B_0EC3_41DE_6BD762BB7E01, 'hideEffect', false); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEEDDAB2_E12B_0EC0_41D4_A75DB7D8AB9A, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E43CCC1_4AB2_80C7_41CE_85755C1DCA5B, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B6BF9_06DA_3AA3_419A_087F23F998B6, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125A9BF9_06DA_3AA3_4184_8463794B7A67, 'hideEffect', false); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567CDF96_45D0_E709_41B2_7E5577F70A7A, 'hideEffect', false); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563CC5A0_45D0_5B09_41C9_860049F94C59, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_camera",
   "start": "this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, true); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true)"
  },
  {
   "media": "this.panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE",
   "end": "this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_EEEC0AB2_E12B_0EC0_41E1_F520AFFA84CF, 'hideEffect', false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEEEFAB2_E12B_0EC0_41A8_981D5B622F16, 'hideEffect', false); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A05827_4F0D_2A89_41BF_FC8E49381978, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125ADBF9_06DA_3AA2_4197_E1F39E7BA3ED, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A04827_4F0D_2A89_419D_B0C150C9F0C1, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125AFBFA_06DA_3AA1_4193_EEFB0E770FDD, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567D6F96_45D0_E709_41CE_49B2DEFCBD90, 'hideEffect', false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563D35A0_45D0_5B09_41AF_8A375239D1BC, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.setEndToItemIndex(this.mainPlayList, 7, 8); this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false); this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_EEEC3AB2_E12B_0EC0_41E7_E74E355EBBBB, 'hideEffect', false); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEEEEAB2_E12B_0EC0_41CF_9B7E37398740, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125ADBF9_06DA_3AA2_4197_E1F39E7BA3ED, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125AFBFA_06DA_3AA1_4193_EEFB0E770FDD, 'hideEffect', false); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_567D4F96_45D0_E709_41B8_1A9A239FD54F, 'hideEffect', false); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_563D25A0_45D0_5B09_41C0_CEBF6CDB3727, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_camera",
   "start": "this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, true); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true)"
  },
  {
   "media": "this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670",
   "end": "this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEEEDAB3_E12B_0EC1_41C0_B45F3D871956, 'hideEffect', false); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7364DA_06DE_EEE1_418A_F4341766A3AD, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_59A00828_4F0D_2A87_41B0_CF83D17992F9, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A0E828_4F0D_2A87_41D0_2A93D7462929, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125A3BFA_06DA_3AA6_4192_519F7CB6FEA8, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.setEndToItemIndex(this.mainPlayList, 8, 9); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEEECAB2_E12B_0EC0_41BC_45CF62DEA4EA, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7364DA_06DE_EEE1_418A_F4341766A3AD, 'showEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125A3BFA_06DA_3AA6_4192_519F7CB6FEA8, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_camera",
   "start": "this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A",
   "end": "this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEED0AB3_E12B_0EC1_41E9_C43CCCB6E3E4, 'hideEffect', false); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7254DA_06DE_EEE1_4191_FD03F18178F0, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_59A0B828_4F0D_2A87_41A1_B01F758D8AB4, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A09828_4F0D_2A87_41C1_9A6BCCDF584E, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125BEBFB_06DA_3AA7_4184_94150F6278B7, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.setEndToItemIndex(this.mainPlayList, 9, 10); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEED3AB3_E12B_0EC1_4183_77F152D8E563, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7254DA_06DE_EEE1_4191_FD03F18178F0, 'showEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125BEBFB_06DA_3AA7_4184_94150F6278B7, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_camera",
   "start": "this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6",
   "end": "this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEED6AB3_E12B_0EC1_41E5_30223408BDA9, 'hideEffect', false); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7174DB_06DE_EEE7_4196_B1901E996C7C, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_59A17829_4F0D_2A99_41D1_1F7A7C264C53, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A15829_4F0D_2A99_41D1_6F8CB7DF1998, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B3BFC_06DA_3AA1_4180_50DCBE088CE8, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); if(this.existsKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')){ if(this.getKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')) { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true, -1, this.effect_1662E893_0234_006D_4176_241F1B39815F, 'showEffect', false); } else { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, -1, this.effect_59A14829_4F0D_2A99_4192_30F20284C8B8, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B', this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B.get('visible')); this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.setEndToItemIndex(this.mainPlayList, 10, 11); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEED1AB3_E12B_0EC1_41E6_E62D9D36F4CB, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7174DB_06DE_EEE7_4196_B1901E996C7C, 'showEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125B3BFC_06DA_3AA1_4180_50DCBE088CE8, 'hideEffect', false); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false); this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true, -1, this.effect_1662E893_0234_006D_4176_241F1B39815F, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_camera",
   "start": "this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true)"
  },
  {
   "media": "this.panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72",
   "end": "this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEED4AB3_E12B_0EC1_4195_89F309780550, 'hideEffect', false); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7064DB_06DE_EEE7_4195_A56DA0935432, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_59A1082A_4F0D_2A9B_4187_2053461FF3A7, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A1F82A_4F0D_2A9B_41CE_301E84B2AD64, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125ABBFC_06DA_3AA2_417F_BD1DACCFBED1, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.setEndToItemIndex(this.mainPlayList, 11, 12); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEED7AB3_E12B_0EC1_41CA_034534860476, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7064DB_06DE_EEE7_4195_A56DA0935432, 'showEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125ABBFC_06DA_3AA2_417F_BD1DACCFBED1, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_camera",
   "start": "this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1",
   "end": "this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false, -1, this.effect_EEEDAAB3_E12B_0EC0_41DD_12D323E42EEE, 'hideEffect', false); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7744DC_06DE_EEE1_418C_28B05F9273F5, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_59A1B82B_4F0D_2A98_41CF_C0A53490C275, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A1882B_4F0D_2A98_4178_7FC9FCC662B4, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125AFBFD_06DA_3AA2_4167_3E34D8822DDF, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); if(this.existsKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')){ if(this.getKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')) { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true, -1, this.effect_16638893_0234_006D_4174_AF202DD64676, 'showEffect', false); } else { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, -1, this.effect_59A2482B_4F0D_2A98_4198_43BF8E4B862A, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B'); if(this.existsKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')){ if(this.getKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')) { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true, -1, this.effect_59A2282C_4F0D_2A98_41CF_9DAB084446C2, 'showEffect', false); } else { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_14982CAB_0625_3052_4185_26C0A2DE6B4A, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600', this.Container_169B519C_0274_039B_414A_050E9DAE8600.get('visible')); this.registerKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B', this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B.get('visible')); this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.setEndToItemIndex(this.mainPlayList, 12, 13); this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, false); this.setComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true, -1, this.effect_EEED5AB3_E12B_0EC1_41D4_8C1AEB57210B, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_1E7744DC_06DE_EEE1_418C_28B05F9273F5, 'showEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125AFBFD_06DA_3AA2_4167_3E34D8822DDF, 'hideEffect', false); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false); this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true, -1, this.effect_16638893_0234_006D_4174_AF202DD64676, 'showEffect', false); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false); this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_14982CAB_0625_3052_4185_26C0A2DE6B4A, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_camera",
   "start": "this.keepComponentVisibility(this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true)"
  },
  {
   "media": "this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37D1ADC_E13F_0E47_41E4_3D191EBA98B8, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A2082C_4F0D_2A98_41D2_C7C00ED7D7C8, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E4C2CC9_4AB2_80C7_41C1_C591F043218F, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A2E82C_4F0D_2A98_41BD_96BA6E2996A2, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A6BFE_06DA_3AA1_4175_BCB63803349E, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E7604DD_06DE_EEE3_4191_D973BE156DD2, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_59A2D82C_4F0D_2A98_41D2_1AE88FB70DFD, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); if(this.existsKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')){ if(this.getKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')) { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true, -1, this.effect_199FB3A1_0274_07AD_4153_5D49D6E62474, 'showEffect', false); } else { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_59A2C82D_4F0D_2A98_41D1_A3AC71EC59A5, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600'); if(this.existsKey('visibility_ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95')){ if(this.getKey('visibility_ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95')) { this.setComponentVisibility(this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95, true, -1, this.effect_15B2BF64_025C_00AB_4167_B61CF414A012, 'showEffect', false); } else { this.setComponentVisibility(this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95, false, -1, this.effect_59A2882D_4F0D_2A98_41C1_25DDA6D4CFC3, 'hideEffect', false); } }; this.unregisterKey('visibility_ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95', this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95.get('visible')); this.registerKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600', this.Container_169B519C_0274_039B_414A_050E9DAE8600.get('visible')); this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 13, 14); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F37DEADB_E13F_0E40_41E3_44F4ADB8F1AE, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E4C2CC9_4AB2_80C7_41C1_C591F043218F, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A6BFE_06DA_3AA1_4175_BCB63803349E, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E7604DD_06DE_EEE3_4191_D973BE156DD2, 'showEffect', false); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false); this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true, -1, this.effect_199FB3A1_0274_07AD_4153_5D49D6E62474, 'showEffect', false); this.keepComponentVisibility(this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95, false); this.setComponentVisibility(this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95, true, -1, this.effect_15B2BF64_025C_00AB_4167_B61CF414A012, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true); this.keepComponentVisibility(this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95, true)"
  },
  {
   "media": "this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37D4ADC_E13F_0E47_41DC_5E20C17F6A23, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A3682D_4F0D_2A98_41CF_D1D3DB351335, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E4F0CCB_4AB2_80DB_41D1_44787443D2AC, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A3482D_4F0D_2A98_41D1_69B9F693A994, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_1255CBFF_06DA_3A9F_418C_CA938A27D67A, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_544A21AA_45F0_7B19_4195_105485FED2D6, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_59A3382E_4F0D_2A98_41B5_34750B9FEC21, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 14, 15); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F37D5ADC_E13F_0E47_41BA_BA0E3377211C, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E4F0CCB_4AB2_80DB_41D1_44787443D2AC, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_1255CBFF_06DA_3A9F_418C_CA938A27D67A, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_544A21AA_45F0_7B19_4195_105485FED2D6, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37CBADC_E13F_0E47_41DA_B78B3E1B1C2B, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A3F82E_4F0D_2A98_41D1_E918BB0015B8, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E4E3CCC_4AB2_80DD_41C2_BA91AE1BEF57, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A3D82E_4F0D_2A98_41A1_3590B430FF55, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A8BFF_06DA_3A9E_417D_5DA367FC13E6, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E7574DE_06DE_EEE1_4188_D158B31222E3, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_59A3C82E_4F0D_2A98_417B_746FE4A54D52, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 15, 16); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F37D6ADC_E13F_0E47_41DB_0FBCCFDBBBFD, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E4E3CCC_4AB2_80DD_41C2_BA91AE1BEF57, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A8BFF_06DA_3A9E_417D_5DA367FC13E6, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E7574DE_06DE_EEE1_4188_D158B31222E3, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37DBADC_E13F_0E47_41E8_3A2E8A997DBE, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A2282F_4F0D_2A98_41C7_D496632F6D26, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E4E8CCC_4AB2_80DD_41C4_086FFB6F687D, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A2082F_4F0D_2A98_41D2_E5F19153A0A3, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125ACC00_06DA_3D61_419A_2378FF03C320, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E75A4DF_06DE_EE9F_411D_4167B78C0128, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_59A2D82F_4F0D_2A98_4180_BED2CB1076A2, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 16, 17); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F3726ADC_E13F_0E47_41EB_2A95E9CD7216, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E4E8CCC_4AB2_80DD_41C4_086FFB6F687D, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125ACC00_06DA_3D61_419A_2378FF03C320, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E75A4DF_06DE_EE9F_411D_4167B78C0128, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37DFADC_E13F_0E40_41C7_B4164B7D419F, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A28830_4F0D_2A88_41C6_2985254A62A9, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E49DCCE_4AB2_80DD_41BC_9F60B8860061, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A36830_4F0D_2A88_41C4_E7A9AC50FA35, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A0C00_06DA_3D62_4194_67C20E9E8AC0, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E7484DF_06DE_EE9F_4189_E075EEC1A008, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_59A35830_4F0D_2A88_41CD_8B08FD48E474, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 17, 18); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F37DDADC_E13F_0E40_41E0_3125EBBD2E7C, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E49DCCE_4AB2_80DD_41BC_9F60B8860061, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A0C00_06DA_3D62_4194_67C20E9E8AC0, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E7484DF_06DE_EE9F_4189_E075EEC1A008, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37D5ADC_E13F_0E40_41E8_CC14149352D1, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A32831_4F0D_2A88_41D2_C71FE26A77B7, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E480CCF_4AB2_80DB_41CE_1EC5B6728B14, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A31831_4F0D_2A88_41D0_C02607C70211, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A4C01_06DA_3D63_4193_7CF6A44AE580, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E0BA4E0_06DE_EEA1_4176_B0E56EBF4C30, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_59A3F831_4F0D_2A88_41C4_4DB86EB54CD2, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 18, 19); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F37D0ADC_E13F_0E40_41C7_AFB4B2EEF981, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E480CCF_4AB2_80DB_41CE_1EC5B6728B14, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A4C01_06DA_3D63_4193_7CF6A44AE580, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E0BA4E0_06DE_EEA1_4176_B0E56EBF4C30, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37CBADC_E13F_0E40_41E8_50251F02A8DB, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A3C832_4F0D_2A88_41BC_7C4512D400F8, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E49ECD0_4AB2_80C5_41C8_07070D6B137E, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A3A832_4F0D_2A88_41CE_1FB9B3560CE9, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A7C01_06DA_3D62_4182_27C5779E05E2, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E0AD4E0_06DE_EEA1_418E_71B1B993C758, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_59A38832_4F0D_2A88_41C6_81249F69EDED, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 19, 20); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F37D6ADC_E13F_0E40_41D7_9B3B42D95EB8, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E49ECD0_4AB2_80C5_41C8_07070D6B137E, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125A7C01_06DA_3D62_4182_27C5779E05E2, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_1E0AD4E0_06DE_EEA1_418E_71B1B993C758, 'showEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  },
  {
   "media": "this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753",
   "end": "this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false, -1, this.effect_F37CEADD_E13F_0E41_41E4_CF4CB0D1432C, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59A45832_4F0D_2A88_41C7_E717FD503855, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E481CD1_4AB2_80C7_41C9_1C7D36DE64FC, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59A44834_4F0D_2A8F_41CE_53CC0028305B, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_1255DC02_06DA_3D61_4173_EE158321AE29, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59A42834_4F0D_2A8F_41D1_B889637154FC, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_1255FC02_06DA_3D66_4174_C317FE09EAA8, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); this.trigger('tourEnded')",
   "player": "this.MainViewerPanoramaPlayer",
   "begin": "this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 20, 0); this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, false); this.setComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true, -1, this.effect_F37CCADC_E13F_0E40_41E2_BF3CDEFB99FF, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_5E481CD1_4AB2_80C7_41C9_1C7D36DE64FC, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_1255DC02_06DA_3D61_4173_EE158321AE29, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_1255FC02_06DA_3D66_4174_C317FE09EAA8, 'hideEffect', false)",
   "class": "PanoramaPlayListItem",
   "camera": "this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_camera",
   "start": "this.keepComponentVisibility(this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true)"
  }
 ],
 "id": "mainPlayList"
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1310ED64_0234_00AB_4177_923E34C9D7A2_0_t.png",
 "id": "album_1310ED64_0234_00AB_4177_923E34C9D7A2_0",
 "width": 1080,
 "label": "1",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1310ED64_0234_00AB_4177_923E34C9D7A2_0.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1080
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3482D_4F0D_2A98_41D1_69B9F693A994",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BEC81D_4F0D_2AB8_41A7_8886BB412CBE",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_1255DC02_06DA_3D61_4173_EE158321AE29",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3682D_4F0D_2A98_41CF_D1D3DB351335",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_5DB355F6_4AD2_80CD_41C1_8CED282B110F",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_4_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_4",
 "width": 1080,
 "label": "Pena Hall (5)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_4.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 722
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567C2F95_45D0_E70B_41C7_28CF1DF85F01",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BED81F_4F0D_2AB8_41BC_2E7D0679E38E",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55669562_4F0D_3A8B_41BD_BC65F771A268",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E7604DD_06DE_EEE3_4191_D973BE156DD2",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59197789_4F0D_2598_41CC_9432CBB467E9",
 "automaticRotationSpeed": 0
},
{
 "class": "PhotoAlbum",
 "thumbnailUrl": "media/album_5C1FEA53_4650_E90F_41C9_B76A98D2BA98_t.png",
 "playList": "this.album_5C1FEA53_4650_E90F_41C9_B76A98D2BA98_AlbumPlayList",
 "label": "Cover",
 "id": "album_5C1FEA53_4650_E90F_41C9_B76A98D2BA98"
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E0AD4E0_06DE_EEA1_418E_71B1B993C758",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED1AB2_E12B_0EC3_41D7_8CBDBBE0EFF4",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_t.jpg",
 "label": "17",
 "id": "panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_C3E79DE1_D22F_B5AD_41C1_C10A5D600874",
  "this.overlay_C037D149_D22E_8AFA_41E1_A0102CC8DB2D"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A3C82E_4F0D_2A98_417B_746FE4A54D52",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_5912777B_4F0D_2579_41AA_BF7D7F4B9DDF",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_6F7D89D7_46DF_AB08_41B1_B402EB3ED0BC",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567D6F96_45D0_E709_41CE_49B2DEFCBD90",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED8AB2_E12B_0EC3_41B8_89EC6726E4B6",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_0_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_0",
 "width": 1080,
 "label": "Pena Hall (1)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_0.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 810
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F321741A_D212_B24C_41D2_BB30BDD9761D",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A05827_4F0D_2A89_41BF_FC8E49381978",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567C1F95_45D0_E70B_41AE_C6AD3680EB59",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A56835_4F0D_2A89_41C3_349210B47DAB",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_t.jpg",
 "label": "11",
 "id": "panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_C0C6D24C_D212_8EFB_41A8_C3C4E3AFA930",
  "this.overlay_C153EB71_D212_BEAA_41E1_2ADD1DEECE13",
  "this.overlay_C16E4779_D215_B69A_41C3_B0265027CF8F",
  "this.overlay_C1CB5EEF_D216_97B5_41E9_2589F0BBD87C"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A17829_4F0D_2A99_41D1_1F7A7C264C53",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_t.jpg",
 "label": "16",
 "id": "panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_CB6E5FD5_D217_ADC5_41C9_28DDBC807D5F"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_11_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_11",
 "width": 1080,
 "label": "Pena Hall (12)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_11.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 814
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125B3BFC_06DA_3AA1_4180_50DCBE088CE8",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567C5F95_45D0_E70B_41C6_CBF27709330B",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BEC81F_4F0D_2AB8_41D3_1CB0715BD760",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_590687A6_4F0D_2588_41C0_589391900786",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 149.57,
  "pitch": 0
 },
 "id": "camera_551435BA_4F0D_25F8_41D1_1372D59CCEB6",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F32E441A_D212_B24C_41E1_CD935252C4C0",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A04827_4F0D_2A89_419D_B0C150C9F0C1",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A09828_4F0D_2A87_41C1_9A6BCCDF584E",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_camera",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55EE05F3_4F0D_2588_41C2_C1FC11ACFE9C",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125A8BFF_06DA_3A9E_417D_5DA367FC13E6",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 88.93,
  "pitch": 0
 },
 "id": "camera_5525A5AC_4F0D_2598_41D0_82797DE06D9E",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A44834_4F0D_2A8F_41CE_53CC0028305B",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED7AB3_E12B_0EC1_41CA_034534860476",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_t.jpg",
 "label": "5",
 "id": "panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_76723383_6586_AA61_41B5_B5CF4697C49B",
  "this.overlay_765F7237_6587_EAA0_41CF_3EB50982AE58"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_5_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_5",
 "width": 1080,
 "label": "Pena Hall (6)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_5.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 722
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E43CCC1_4AB2_80C7_41CE_85755C1DCA5B",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A09825_4F0D_2A89_41AF_2CF0EFF87003",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/photo_1205000E_0234_0077_417F_F6496DA9B0B6_t.png",
 "id": "photo_1205000E_0234_0077_417F_F6496DA9B0B6",
 "width": 1080,
 "label": "8",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/photo_1205000E_0234_0077_417F_F6496DA9B0B6.png",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 1080
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_590DC7B4_4F0D_2588_41CE_93653A2002A1",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BE281F_4F0D_2AB8_41B4_66557339C4CD",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BEE81F_4F0D_2AB8_41B9_27719099143C",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_1E7484DF_06DE_EE9F_4189_E075EEC1A008",
 "duration": 1000
},
{
 "class": "PhotoAlbumPlayer",
 "viewerArea": "this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95",
 "id": "ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95PhotoAlbumPlayer",
 "buttonPrevious": [
  "this.IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1",
  "this.IconButton_169A119C_0274_039B_4175_598273203FBC"
 ],
 "buttonNext": [
  "this.IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127",
  "this.IconButton_169BF19C_0274_039B_4179_D1940808CC32"
 ]
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125ABBFC_06DA_3AA2_417F_BD1DACCFBED1",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A01823_4F0D_2A88_41D1_F173F55EC6FD",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567C4F95_45D0_E70B_41BC_CA339030D611",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F37DFADC_E13F_0E40_41C7_B4164B7D419F",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55FFB5E5_4F0D_2588_41D1_FD03157F1CBA",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BFF821_4F0D_2A88_4190_37442373FA0D",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A14826_4F0D_2A8B_41C1_31AB9FC895D7",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563C45A0_45D0_5B09_41B8_552B5B0F7F67",
 "duration": 1000
},
{
 "class": "SlideInEffect",
 "easing": "linear",
 "id": "effect_575048E1_45F0_A90B_41B4_8454F8A3A507",
 "from": "left",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A2282F_4F0D_2A98_41C7_D496632F6D26",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_199FB3A1_0274_07AD_4153_5D49D6E62474",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_555DF580_4F0D_2587_41D2_EB6EF140B506",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A4C835_4F0D_2A89_419F_639E11F97F29",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEECAB2_E12B_0EC0_41BC_45CF62DEA4EA",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED6AB3_E12B_0EC1_41E5_30223408BDA9",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEC3AB2_E12B_0EC0_41E7_E74E355EBBBB",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_5924A75D_4F0D_26B9_41D1_87739424A77E",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BE381F_4F0D_2AB8_41CD_73F3BA703955",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E4E3CCC_4AB2_80DD_41C2_BA91AE1BEF57",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED6AB2_E12B_0EC3_41E8_71A84804DC56",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF8822_4F0D_2A88_41B7_0A991E0C7303",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A1B82B_4F0D_2A98_41CF_C0A53490C275",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_5471A653_4F0D_2688_41C9_FE9FD9454E4C",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_55524571_4F0D_3A89_41B5_47DE952F4DBF",
 "automaticRotationSpeed": 0
},
{
 "thumbnailUrl": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_t.jpg",
 "label": "7",
 "id": "panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FE921A0_6585_69A0_41D4_26752AF7513C",
   "class": "AdjacentPanorama",
   "yaw": -30.43,
   "distance": 1,
   "backwardYaw": 177.86
  },
  {
   "panorama": "this.panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_77C17514_658D_AE60_41C6_6AB78B609189",
  "this.overlay_7478BB59_6583_7AE0_41B1_0E2A6602D090",
  "this.overlay_DF0C89B1_D21D_9DAD_41D4_CF3F2B73EA84",
  "this.overlay_EF7F34CB_E0F5_1A40_41E7_5A0EF6A012A5",
  "this.overlay_EF7F24CB_E0F5_1A40_41EB_0D20E5847524",
  "this.overlay_EF87B162_E0FB_FA40_41AC_8706CD473E8E",
  "this.overlay_EF87D162_E0FB_FA40_41E1_C80B06BD3DFC"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_6CED54F9_46D0_DAFB_41CC_BA81B86CF356",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563C35A0_45D0_5B09_41C9_B79DDD1A20A7",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_F32EA41A_D212_B24C_41C5_8BAC5105DDAC",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A0D825_4F0D_2A89_41B6_E179A01AE78B",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563CF5A0_45D0_5B09_41BD_128AB0B42F28",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_F373FADA_E13F_0E40_41E6_B7A748DE27AB",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_567CAF96_45D0_E709_41C3_DF4887A24140",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_563CC5A0_45D0_5B09_41C9_860049F94C59",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_51983F07_4AF7_814B_41D2_43A5EEA662CB",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_6F7CD9E0_46DF_AB09_41A6_26CB689D34FE",
 "duration": 1000
},
{
 "class": "PanoramaPlayer",
 "displayPlaybackBar": true,
 "viewerArea": "this.MainViewer",
 "gyroscopeVerticalDraggingEnabled": true,
 "mouseControlMode": "drag_acceleration",
 "id": "MainViewerPanoramaPlayer",
 "touchControlMode": "drag_rotation"
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59F7A7C1_4F0D_2588_41BB_47326746C29E",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEEDAAB2_E12B_0EC3_41DF_C1A6CA424F77",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_575CC3CE_4AF3_80DD_41D1_23086BE34BE8",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125BCBF7_06DA_3AAF_4193_592D48640379",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_camera",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_5A85052E_4F0D_3A9B_41CB_8FA1E78156D0",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BFA822_4F0D_2A88_41C7_5E7E59385762",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_EEED9AB2_E12B_0EC3_41E2_1C73325C3D3B",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A11826_4F0D_2A8B_41C1_613EF8223BAB",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF481D_4F0D_2AB8_41AE_8B0F5BC6F96B",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF6820_4F0D_2A88_41C8_9C063CD7E5C1",
 "duration": 1000
},
{
 "class": "Photo",
 "duration": 5000,
 "thumbnailUrl": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_12_t.jpg",
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_12",
 "width": 1080,
 "label": "Pena Hall (13)",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/album_1599A26C_0274_00BB_4166_69A8BF21E56C_12.jpg",
    "class": "ImageResourceLevel"
   }
  ]
 },
 "height": 810
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF681D_4F0D_2AB8_4197_B2D6CC97A4D6",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_camera",
 "automaticRotationSpeed": 0
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "camera_59DF97F5_4F0D_2589_41BD_2EC71A49DD11",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125BABF7_06DA_3AAF_418B_EE7A56D409EB",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_camera",
 "automaticRotationSpeed": 0
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_59BF281E_4F0D_2AB8_41D1_908D44A76DDE",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_5E427CBD_4AB2_80BF_41C6_910E19EC5C93",
 "duration": 1000
},
{
 "class": "FadeInEffect",
 "easing": "cubic_in_out",
 "id": "effect_59A15829_4F0D_2A99_41D1_6F8CB7DF1998",
 "duration": 1000
},
{
 "thumbnailUrl": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_t.jpg",
 "label": "19",
 "id": "panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7",
 "hfovMin": "135%",
 "frames": [
  {
   "class": "CubicPanoramaFrame",
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/f/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/f/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/f/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/u/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/u/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/u/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/r/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/r/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/r/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/b/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/b/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/b/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_t.jpg",
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/d/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/d/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/d/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/l/0/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 4,
      "tags": "ondemand",
      "colCount": 4,
      "width": 2048,
      "height": 2048
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/l/1/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 2,
      "tags": "ondemand",
      "colCount": 2,
      "width": 1024,
      "height": 1024
     },
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0/l/2/{row}_{column}.jpg",
      "class": "TiledImageResourceLevel",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "colCount": 1,
      "width": 512,
      "height": 512
     }
    ]
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753",
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E",
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "class": "Panorama",
 "overlays": [
  "this.overlay_74714C90_6585_9E7F_41D9_5FA1A1C1039A",
  "this.overlay_7441E353_6583_AAE0_41C1_8F782EB8C78D",
  "this.overlay_77057510_6582_AE60_41AE_323176E3B781",
  "this.overlay_5934D159_4650_FB3B_41CD_23FE6C1B4998"
 ],
 "pitch": 0,
 "hfov": 360,
 "partial": false
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125AFBFA_06DA_3AA1_4193_EEFB0E770FDD",
 "duration": 1000
},
{
 "class": "FadeOutEffect",
 "easing": "cubic_in_out",
 "id": "effect_125B8BF5_06DA_3AA3_4187_3151C6AC1276",
 "duration": 1000
},
{
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "class": "PanoramaCameraPosition",
  "yaw": 0,
  "pitch": 0
 },
 "id": "panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_camera",
 "automaticRotationSpeed": 0
},
{
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "MainViewer",
 "toolTipPaddingTop": 4,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "paddingBottom": 0,
 "width": "100%",
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "toolTipPaddingLeft": 6,
 "playbackBarHeadShadowBlurRadius": 3,
 "minWidth": 100,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipBorderRadius": 3,
 "playbackBarLeft": 0,
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#000000",
 "progressBorderColor": "#000000",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 5,
 "paddingRight": 0,
 "borderSize": 0,
 "displayTooltipInTouchScreens": true,
 "toolTipBorderColor": "#767676",
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "minHeight": 50,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "height": "100%",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "class": "ViewerArea",
 "playbackBarRight": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "toolTipTextShadowBlurRadius": 3,
 "progressBarBorderSize": 0,
 "playbackBarProgressBorderSize": 0,
 "toolTipPaddingBottom": 4,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowColor": "#FFFFFF",
 "paddingLeft": 0,
 "paddingTop": 0,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarBorderRadius": 0,
 "transitionDuration": 500,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 1,
 "toolTipFontStyle": "normal",
 "progressLeft": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowVerticalLength": 0,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "playbackBarHeadShadowColor": "#000000",
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "transitionMode": "blending",
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 0,
 "toolTipBackgroundColor": "#FFFFFF",
 "shadow": false,
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#FFFFFF",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "data": {
  "name": "Main Viewer"
 }
},
{
 "layout": "absolute",
 "paddingLeft": 0,
 "children": [
  "this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82",
  "this.Label_CE742697_D2F5_BE44_41C7_474628514678",
  "this.Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A",
  "this.Label_F00FC399_E135_1EC0_41E7_2FF230525D08",
  "this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920"
 ],
 "id": "Container_CE74C697_D2F5_BE44_41AF_3B0EDF27AF50",
 "left": 30,
 "backgroundOpacity": 0,
 "width": 573,
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "overflow": "visible",
 "propagateClick": true,
 "verticalAlign": "top",
 "top": 30,
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "height": 133,
 "contentOpaque": false,
 "data": {
  "name": "--STICKER"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.5
},
{
 "id": "ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2",
 "width": "21.194%",
 "scrollBarWidth": 10,
 "itemLabelFontColor": "#000000",
 "paddingBottom": 10,
 "selectedItemLabelFontWeight": "bold",
 "borderRadius": 15,
 "itemLabelGap": 10,
 "right": "39.14%",
 "minWidth": 1,
 "playList": "this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2_playlist",
 "itemBackgroundColorDirection": "vertical",
 "itemThumbnailShadowColor": "#000000",
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "itemPaddingBottom": 3,
 "borderSize": 0,
 "itemLabelFontStyle": "normal",
 "paddingRight": 20,
 "scrollBarColor": "#FFFFFF",
 "minHeight": 1,
 "itemLabelHorizontalAlign": "center",
 "itemMode": "normal",
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "itemOpacity": 1,
 "itemLabelFontFamily": "Montserrat SemiBold",
 "class": "ThumbnailList",
 "scrollBarOpacity": 0.5,
 "itemBorderRadius": 0,
 "itemThumbnailShadowOpacity": 0.8,
 "paddingTop": 10,
 "height": "12.443%",
 "itemPaddingLeft": 3,
 "paddingLeft": 20,
 "itemHorizontalAlign": "center",
 "layout": "horizontal",
 "itemThumbnailShadow": true,
 "itemLabelPosition": "bottom",
 "itemThumbnailShadowSpread": 1,
 "backgroundOpacity": 0.69,
 "itemBackgroundOpacity": 0,
 "itemThumbnailBorderRadius": 5,
 "itemThumbnailShadowHorizontalLength": 3,
 "itemPaddingTop": 3,
 "itemBackgroundColor": [],
 "propagateClick": false,
 "itemBackgroundColorRatios": [],
 "bottom": "0.12%",
 "itemThumbnailShadowVerticalLength": 3,
 "itemThumbnailOpacity": 1,
 "itemPaddingRight": 3,
 "backgroundColorDirection": "vertical",
 "horizontalAlign": "center",
 "itemLabelTextDecoration": "none",
 "shadow": false,
 "itemLabelFontWeight": "bold",
 "scrollBarMargin": 2,
 "itemThumbnailShadowBlurRadius": 4,
 "itemVerticalAlign": "middle",
 "itemLabelFontSize": "2.02vh",
 "data": {
  "name": "ThumbnailList1355"
 },
 "itemThumbnailScaleMode": "fit_outside"
},
{
 "paddingLeft": 0,
 "id": "IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": 46,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "transparencyActive": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.png",
 "top": "43.7%",
 "paddingRight": 0,
 "borderSize": 0,
 "mode": "push",
 "minHeight": 1,
 "click": "this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true, 0, this.effect_575048E1_45F0_A90B_41B4_8454F8A3A507, 'showEffect', false)",
 "horizontalAlign": "center",
 "maxWidth": 602,
 "shadow": false,
 "height": 76.05,
 "maxHeight": 514,
 "class": "IconButton",
 "data": {
  "name": "Informastion Button Ballroom"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "paddingLeft": 0,
 "id": "IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": 46,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "transparencyActive": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.png",
 "top": "43.7%",
 "paddingRight": 0,
 "borderSize": 0,
 "mode": "push",
 "minHeight": 1,
 "click": "this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true, 0, this.effect_15392E35_06DE_5DA3_4179_03670FD68F90, 'showEffect', false)",
 "horizontalAlign": "center",
 "maxWidth": 602,
 "shadow": false,
 "height": 76.05,
 "maxHeight": 514,
 "class": "IconButton",
 "data": {
  "name": "Informastion Button Pena Hall"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "paddingLeft": 0,
 "id": "IconButton_5EF588D1_4AD2_80C7_41CF_F95CA7CCEF54",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": 51,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "transparencyActive": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_5EF588D1_4AD2_80C7_41CF_F95CA7CCEF54.png",
 "bottom": "0%",
 "paddingRight": 0,
 "borderSize": 0,
 "mode": "push",
 "minHeight": 1,
 "click": "this.mainPlayList.set('selectedIndex', 0)",
 "horizontalAlign": "center",
 "maxWidth": 691,
 "shadow": false,
 "height": 45.35,
 "maxHeight": 691,
 "class": "IconButton",
 "data": {
  "name": "Home Button"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "layout": "absolute",
 "paddingLeft": 0,
 "children": [
  "this.Container_0F3A8AE5_01D4_01B5_4168_B11E8260CD32",
  "this.Container_0F384AE5_01D4_01B5_417D_4F14A7AD701E"
 ],
 "scrollBarOpacity": 0.5,
 "id": "Container_0F381AE5_01D4_01B5_4175_8D61D573211B",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "right": "0%",
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": true,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "bottom": "0%",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "click": "this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, 0, null, null, false)",
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "contentOpaque": false,
 "data": {
  "name": "--INFO Ballroom"
 },
 "paddingTop": 0
},
{
 "layout": "absolute",
 "paddingLeft": 0,
 "children": [
  "this.Container_169A619C_0274_039B_4136_8C8129C9DEA0",
  "this.Container_169B719C_0274_039B_4180_E837AC595D3B"
 ],
 "scrollBarOpacity": 0.5,
 "id": "Container_169B519C_0274_039B_414A_050E9DAE8600",
 "left": "0%",
 "backgroundOpacity": 0.6,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "right": "0%",
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": true,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "bottom": "0%",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "click": "this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, 0, null, null, false)",
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "contentOpaque": false,
 "data": {
  "name": "--INFO Pena Hall"
 },
 "paddingTop": 0
},
{
 "layout": "absolute",
 "paddingLeft": 0,
 "children": [
  "this.ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E",
  "this.Label_56669FC4_45D0_E709_41CA_97A91230009F",
  "this.Label_563B85C4_45D0_5B09_41CB_518A56160042",
  "this.HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C",
  "this.Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92"
 ],
 "height": "100%",
 "id": "Container_57776368_45F3_BF19_41CB_FB214540E552",
 "left": "0%",
 "backgroundOpacity": 1,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "0%",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "data": {
  "name": "START MENU"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.5
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55DCC601_4F0D_2689_41B2_7E1B29377034, this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A); this.startPanoramaWithCamera(this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670, this.camera_55DCC601_4F0D_2689_41B2_7E1B29377034); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2919A9_45D0_EB1B_41C8_9E0D42C1A352",
   "pitch": -17.07,
   "yaw": 67.88,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 21.51,
   "distance": 100
  }
 ],
 "id": "overlay_7DA57ADE_6582_FF6D_41D2_CE3C0195DE62",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 67.88,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -17.07,
   "hfov": 21.51
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55CB760E_4F0D_2698_41D0_7D326C07C269, this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A); this.startPanoramaWithCamera(this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6, this.camera_55CB760E_4F0D_2698_41D0_7D326C07C269); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B29F9A9_45D0_EB1B_41D0_5824AB3F0B2A",
   "pitch": -10.76,
   "yaw": -26.35,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17.54,
   "distance": 100
  }
 ],
 "id": "overlay_7D4DEF9F_6583_75EB_41C0_496A83571A48",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -26.35,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -10.76,
   "hfov": 17.54
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55B9A61D_4F0D_26B8_41CC_1A3AD32C3C3C, this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A); this.startPanoramaWithCamera(this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1, this.camera_55B9A61D_4F0D_26B8_41CC_1A3AD32C3C3C); this.mainPlayList.set('selectedIndex', 12)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD659AA_45D0_EB19_41D1_5F1D66382C64",
   "pitch": -8,
   "yaw": 64.55,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.97,
   "distance": 100
  }
 ],
 "id": "overlay_7D8BC6E5_6582_B75F_41D2_2F7BA3155188",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 64.55,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -8,
   "hfov": 10.97
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55669562_4F0D_3A8B_41BD_BC65F771A268, this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE); this.startPanoramaWithCamera(this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475, this.camera_55669562_4F0D_3A8B_41BD_BC65F771A268); this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD039B7_45D0_EB77_41A6_F141FF73C66C",
   "pitch": -16.77,
   "yaw": 62.89,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17.71,
   "distance": 100
  }
 ],
 "id": "overlay_C7A718A8_D212_924C_41A2_3547B5E01D03",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 62.89,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -16.77,
   "hfov": 17.71
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 19)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD089B8_45D0_EB79_41CE_DF9B083BC572",
   "pitch": -11.05,
   "yaw": 74.39,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 4.12,
   "distance": 50
  }
 ],
 "id": "overlay_CB6F163B_D216_9E4C_41E4_29C12180E238",
 "data": {
  "label": "Arrow 06b Left-Up"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 74.39,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 29,
      "height": 16
     }
    ]
   },
   "pitch": -11.05,
   "hfov": 4.12
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55524571_4F0D_3A89_41B5_47DE952F4DBF, this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE); this.startPanoramaWithCamera(this.panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33, this.camera_55524571_4F0D_3A89_41B5_47DE952F4DBF); this.mainPlayList.set('selectedIndex', 17)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD3E9B8_45D0_EB79_41C2_221F1146B60A",
   "pitch": -20.23,
   "yaw": -17.1,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 8.12,
   "distance": 50
  }
 ],
 "id": "overlay_C7BBE121_D213_927C_41E5_8805DCC6E683",
 "data": {
  "label": "Arrow 06a Right-Up"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -17.1,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 29,
      "height": 16
     }
    ]
   },
   "pitch": -20.23,
   "hfov": 8.12
  }
 ],
 "rollOverDisplay": false
},
{
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "ViewerAreaLabeled_56A6371B_45F3_A73F_41CA_CD4266A2AB1E",
 "toolTipPaddingTop": 4,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "paddingBottom": 0,
 "width": "61.523%",
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "right": "0%",
 "playbackBarHeadShadowBlurRadius": 3,
 "minWidth": 1,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipBorderRadius": 3,
 "toolTipPaddingLeft": 6,
 "playbackBarLeft": 0,
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#000000",
 "progressBorderColor": "#000000",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "paddingRight": 0,
 "borderSize": 0,
 "displayTooltipInTouchScreens": true,
 "toolTipBorderColor": "#767676",
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "minHeight": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "height": "100%",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "class": "ViewerArea",
 "playbackBarRight": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "toolTipTextShadowBlurRadius": 3,
 "toolTipPaddingBottom": 4,
 "progressBarBorderSize": 0,
 "playbackBarProgressBorderSize": 0,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowColor": "#333333",
 "paddingLeft": 0,
 "paddingTop": 0,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarBorderRadius": 0,
 "transitionDuration": 0,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 1,
 "toolTipFontStyle": "normal",
 "progressLeft": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowVerticalLength": 0,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": "0%",
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "transitionMode": "fade_out_fade_in",
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "shadow": false,
 "progressHeight": 10,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#606060",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "data": {
  "name": "Viewer 4"
 }
},
{
 "paddingLeft": 0,
 "id": "IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1",
 "backgroundOpacity": 0,
 "width": "12%",
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 70,
 "rollOverIconURL": "skin/IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1_rollover.png",
 "transparencyActive": true,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1.png",
 "borderSize": 0,
 "mode": "push",
 "paddingRight": 0,
 "minHeight": 70,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1_pressed.png",
 "maxWidth": 150,
 "shadow": false,
 "height": "8%",
 "pressedRollOverIconURL": "skin/IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1_pressed_rollover.png",
 "maxHeight": 150,
 "class": "IconButton",
 "data": {
  "name": "IconButton <"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "paddingLeft": 0,
 "id": "IconButton_169A119C_0274_039B_4175_598273203FBC",
 "backgroundOpacity": 0,
 "width": "12%",
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 70,
 "rollOverIconURL": "skin/IconButton_169A119C_0274_039B_4175_598273203FBC_rollover.png",
 "transparencyActive": true,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_169A119C_0274_039B_4175_598273203FBC.png",
 "borderSize": 0,
 "mode": "push",
 "paddingRight": 0,
 "minHeight": 70,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_169A119C_0274_039B_4175_598273203FBC_pressed.png",
 "maxWidth": 150,
 "shadow": false,
 "height": "8%",
 "pressedRollOverIconURL": "skin/IconButton_169A119C_0274_039B_4175_598273203FBC_pressed_rollover.png",
 "maxHeight": 150,
 "class": "IconButton",
 "data": {
  "name": "IconButton <"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "paddingLeft": 0,
 "id": "IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127",
 "backgroundOpacity": 0,
 "width": "12%",
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 70,
 "rollOverIconURL": "skin/IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127_rollover.png",
 "transparencyActive": true,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127.png",
 "borderSize": 0,
 "mode": "push",
 "paddingRight": 0,
 "minHeight": 70,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127_pressed.png",
 "maxWidth": 150,
 "shadow": false,
 "height": "8%",
 "pressedRollOverIconURL": "skin/IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127_pressed_rollover.png",
 "maxHeight": 150,
 "class": "IconButton",
 "data": {
  "name": "IconButton >"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "paddingLeft": 0,
 "id": "IconButton_169BF19C_0274_039B_4179_D1940808CC32",
 "backgroundOpacity": 0,
 "width": "12%",
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 70,
 "rollOverIconURL": "skin/IconButton_169BF19C_0274_039B_4179_D1940808CC32_rollover.png",
 "transparencyActive": true,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_169BF19C_0274_039B_4179_D1940808CC32.png",
 "borderSize": 0,
 "mode": "push",
 "paddingRight": 0,
 "minHeight": 70,
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_169BF19C_0274_039B_4179_D1940808CC32_pressed.png",
 "maxWidth": 150,
 "shadow": false,
 "height": "8%",
 "pressedRollOverIconURL": "skin/IconButton_169BF19C_0274_039B_4179_D1940808CC32_pressed_rollover.png",
 "maxHeight": 150,
 "class": "IconButton",
 "data": {
  "name": "IconButton >"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_5924A75D_4F0D_26B9_41D1_87739424A77E, this.panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E); this.startPanoramaWithCamera(this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD, this.camera_5924A75D_4F0D_26B9_41D1_87739424A77E); this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2F5996_45D0_EB09_41AF_123711CC1118",
   "pitch": -14.6,
   "yaw": 15.29,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.91,
   "distance": 50
  }
 ],
 "id": "overlay_74B94B68_658E_9AA0_41B2_7736A5B41F14",
 "data": {
  "label": "Ballroom"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 15.29,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 29,
      "height": 16
     }
    ]
   },
   "pitch": -14.6,
   "hfov": 9.91
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_593E1748_4F0D_2698_41C1_ADF4F4E27FFC, this.panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E); this.startPanoramaWithCamera(this.panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7, this.camera_593E1748_4F0D_2698_41C1_ADF4F4E27FFC); this.mainPlayList.set('selectedIndex', 3)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2FC998_45D0_EB39_41D0_3B848B8CD369",
   "pitch": -12.41,
   "yaw": -11.43,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.88,
   "distance": 50
  }
 ],
 "id": "overlay_7573EAA6_658F_BBA0_416C_0D7C5ECAA43A",
 "data": {
  "label": "Pena Hall"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -11.43,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 29,
      "height": 16
     }
    ]
   },
   "pitch": -12.41,
   "hfov": 10.88
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "yaw": 17.08,
   "hfov": 2.73,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 49,
      "height": 72
     }
    ]
   },
   "pitch": -8.24
  }
 ],
 "id": "overlay_EE1D1250_E0EB_3E5F_41C2_C8F73F760C4D",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 17.08,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 15,
      "height": 23
     }
    ]
   },
   "pitch": -8.24,
   "hfov": 2.73
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 163,
      "height": 50
     }
    ]
   },
   "pitch": -8.19,
   "yaw": 22.59,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.13,
   "distance": 50
  }
 ],
 "id": "overlay_EE1CA250_E0EB_3E40_41E2_F24A3C6B5195",
 "data": {
  "label": "Ballroom"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 22.59,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_3_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 52,
      "height": 16
     }
    ]
   },
   "pitch": -8.19,
   "hfov": 9.13
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "yaw": -20.78,
   "hfov": 2.74,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 49,
      "height": 72
     }
    ]
   },
   "pitch": -6.58
  }
 ],
 "id": "overlay_F0D1019E_E0F5_3AC0_41BB_B045EC778708",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -20.78,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_4_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 15,
      "height": 23
     }
    ]
   },
   "pitch": -6.58,
   "hfov": 2.74
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 163,
      "height": 50
     }
    ]
   },
   "pitch": -6.51,
   "yaw": -15.31,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.16,
   "distance": 50
  }
 ],
 "id": "overlay_F0D1119E_E0F5_3AC0_41D4_DC895B12A985",
 "data": {
  "label": "Pena Hall"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -15.31,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_5_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 52,
      "height": 16
     }
    ]
   },
   "pitch": -6.51,
   "hfov": 9.16
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6FE921A0_6585_69A0_41D4_26752AF7513C, this.camera_591FA798_4F0D_2587_4195_C20DAD93BA3A); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2889A7_45D0_EB17_41C8_0F3D3FDF1568",
   "pitch": -28.2,
   "yaw": -91.07,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 18.16,
   "distance": 100
  }
 ],
 "id": "overlay_76FDBFBD_6586_99A0_41C2_543AA0EEB777",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -91.07,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -28.2,
   "hfov": 18.16
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_590687A6_4F0D_2588_41C0_589391900786, this.panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE); this.startPanoramaWithCamera(this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6, this.camera_590687A6_4F0D_2588_41C0_589391900786); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2969A7_45D0_EB17_41CF_DB4A5538B307",
   "pitch": -6.75,
   "yaw": -0.14,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 12.18,
   "distance": 100
  }
 ],
 "id": "overlay_761346BF_6585_EBA0_419E_DB49C74F5270",
 "data": {
  "label": "Circle Door 02"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -0.14,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -6.75,
   "hfov": 12.18
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59391733_4F0D_2689_41C4_4776073AFABF, this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD); this.startPanoramaWithCamera(this.panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E, this.camera_59391733_4F0D_2689_41C4_4776073AFABF); this.mainPlayList.set('selectedIndex', 1)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2CC99B_45D0_EB3F_41CA_1088C8CA5A79",
   "pitch": -19.71,
   "yaw": -78.11,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 12.36,
   "distance": 50
  }
 ],
 "id": "overlay_74C516BA_658D_6BA0_41CD_40E7EA69E600",
 "data": {
  "label": "Arrow 06a Left-Up"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -78.11,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 29,
      "height": 16
     }
    ]
   },
   "pitch": -19.71,
   "hfov": 12.36
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_5936571E_4F0D_26B8_41BE_18D28A200D63, this.panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD); this.startPanoramaWithCamera(this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F, this.camera_5936571E_4F0D_26B8_41BE_18D28A200D63); this.mainPlayList.set('selectedIndex', 4)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2C899B_45D0_EB3F_41A6_D25928D75EAA",
   "pitch": -8.02,
   "yaw": -1.19,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.75,
   "distance": 100
  }
 ],
 "id": "overlay_6AE0D3B5_6583_E9A0_41D8_F8C895ACA462",
 "data": {
  "label": "Circle Door 02"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -1.19,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -8.02,
   "hfov": 6.75
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": false,
 "items": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_1_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 138,
      "height": 43
     }
    ]
   },
   "pitch": -3.46,
   "yaw": -1.21,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.77,
   "distance": 50
  }
 ],
 "id": "overlay_6A00E7A8_6582_A9A0_41CD_F635F09BCDC3",
 "data": {
  "label": "Masuk Lobby"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -1.21,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_1_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 51,
      "height": 16
     }
    ]
   },
   "pitch": -3.46,
   "hfov": 7.77
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59D5B7E8_4F0D_2598_41BA_B148DA5E881A, this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6); this.startPanoramaWithCamera(this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A, this.camera_59D5B7E8_4F0D_2598_41BA_B148DA5E881A); this.mainPlayList.set('selectedIndex', 9)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD639AA_45D0_EB19_41C5_88B67F54F252",
   "pitch": -12.06,
   "yaw": 144.19,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 23.87,
   "distance": 100
  }
 ],
 "id": "overlay_72EDD183_66E2_7748_41C1_D3C61BD2B365",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 144.19,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -12.06,
   "hfov": 23.87
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59EBC7DB_4F0D_25B9_41CF_403FFC2AC87D, this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6); this.startPanoramaWithCamera(this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670, this.camera_59EBC7DB_4F0D_25B9_41CF_403FFC2AC87D); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD699AA_45D0_EB19_41C8_F4098D9A0778",
   "pitch": -8.88,
   "yaw": 113.55,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 16.58,
   "distance": 100
  }
 ],
 "id": "overlay_7316F2E2_66E5_DACB_41D0_91CBAB118D7C",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 113.55,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -8.88,
   "hfov": 16.58
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59E197CE_4F0D_2598_41AD_4DC6EA3FB719, this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6); this.startPanoramaWithCamera(this.panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE, this.camera_59E197CE_4F0D_2598_41AD_4DC6EA3FB719); this.mainPlayList.set('selectedIndex', 7)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD759AB_45D0_EB1F_41CF_73A66435F048",
   "pitch": -8,
   "yaw": -134.04,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17.93,
   "distance": 100
  }
 ],
 "id": "overlay_72D516A5_66E2_5D49_41D1_A134FF6E6400",
 "data": {
  "label": "Circle Door 02"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -134.04,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -8,
   "hfov": 17.93
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59F7A7C1_4F0D_2588_41BB_47326746C29E, this.panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01); this.startPanoramaWithCamera(this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082, this.camera_59F7A7C1_4F0D_2588_41BB_47326746C29E); this.mainPlayList.set('selectedIndex', 14)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD3F9B6_45D0_EB09_419A_31C70BF2502F",
   "pitch": -20.79,
   "yaw": -179.79,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17.29,
   "distance": 100
  }
 ],
 "id": "overlay_C734A7A2_D26E_75AE_41E9_BEDDD41F0C64",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -179.79,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -20.79,
   "hfov": 17.29
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_590DC7B4_4F0D_2588_41CE_93653A2002A1, this.panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01); this.startPanoramaWithCamera(this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475, this.camera_590DC7B4_4F0D_2588_41CE_93653A2002A1); this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD049B7_45D0_EB77_41C9_13FF8D84EF2F",
   "pitch": -7.95,
   "yaw": 179.59,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.37,
   "distance": 100
  }
 ],
 "id": "overlay_C780CDD8_D26E_F59B_41A1_28485AB0D236",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 179.59,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -7.95,
   "hfov": 7.37
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59DF97F5_4F0D_2589_41BD_2EC71A49DD11, this.panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72); this.startPanoramaWithCamera(this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670, this.camera_59DF97F5_4F0D_2589_41BD_2EC71A49DD11); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD729AB_45D0_EB1F_41C4_CEFB474ED8BF",
   "pitch": -8.35,
   "yaw": -179.28,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 26.28,
   "distance": 100
  }
 ],
 "id": "overlay_DD1ADA92_D215_9E6F_41DC_0ABB306EB8D6",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -179.28,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -8.35,
   "hfov": 26.28
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59CA5802_4F0D_2A8B_41D2_EFEF7F653C36, this.panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72); this.startPanoramaWithCamera(this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6, this.camera_59CA5802_4F0D_2A8B_41D2_EFEF7F653C36); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD789AD_45D0_EB16_41D0_644FBDDC0B61",
   "pitch": -13.63,
   "yaw": -131.93,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 20.68,
   "distance": 100
  }
 ],
 "id": "overlay_DDCFCA5E_D212_BE96_41DD_769D307C30F0",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -131.93,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -13.63,
   "hfov": 20.68
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55A8162A_4F0D_269B_41CC_5B41D68A5B60, this.panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33); this.startPanoramaWithCamera(this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE, this.camera_55A8162A_4F0D_269B_41CC_5B41D68A5B60); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD049B9_45D0_EB7B_41B9_D3FE2FC73C6D",
   "pitch": -34.86,
   "yaw": 120.96,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.84,
   "distance": 100
  }
 ],
 "id": "overlay_C576DC07_D21E_9245_41BD_78873B84BEB2",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 120.96,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -34.86,
   "hfov": 14.84
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_5596B639_4F0D_26F9_41D3_4E3F37E50151, this.panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33); this.startPanoramaWithCamera(this.panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49, this.camera_5596B639_4F0D_26F9_41D3_4E3F37E50151); this.mainPlayList.set('selectedIndex', 18)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD029B9_45D0_EB7B_41BE_E2BA9EBE0854",
   "pitch": -8.87,
   "yaw": 15.28,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.82,
   "distance": 100
  }
 ],
 "id": "overlay_C577A5C3_D21E_923C_41A7_A0F1122C5767",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 15.28,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -8.87,
   "hfov": 10.82
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_592B476B_4F0D_2698_41D1_4669E54F70DB, this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082); this.startPanoramaWithCamera(this.panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01, this.camera_592B476B_4F0D_2698_41D1_4669E54F70DB); this.mainPlayList.set('selectedIndex', 15)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD2D9B5_45D0_EB0B_41A9_578E3DEFA06E",
   "pitch": -12.05,
   "yaw": 0.11,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 15.25,
   "distance": 100
  }
 ],
 "id": "overlay_C6CE7D0A_D212_9A7F_41E2_D9AC16AF6801",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 0.11,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -12.05,
   "hfov": 15.25
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_5912777B_4F0D_2579_41AA_BF7D7F4B9DDF, this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082); this.startPanoramaWithCamera(this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE, this.camera_5912777B_4F0D_2579_41AA_BF7D7F4B9DDF); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD2B9B5_45D0_EB0B_41D0_7DBFD04BD3F1",
   "pitch": -18.03,
   "yaw": 130.71,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17.59,
   "distance": 100
  }
 ],
 "id": "overlay_C6DB68D9_D213_9B9D_41E3_5E82569C38ED",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 130.71,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -18.03,
   "hfov": 17.59
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59197789_4F0D_2598_41CC_9432CBB467E9, this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082); this.startPanoramaWithCamera(this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475, this.camera_59197789_4F0D_2598_41CC_9432CBB467E9); this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD329B6_45D0_EB09_41C1_E8C97A337F4B",
   "pitch": -13.29,
   "yaw": 176.99,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 16.63,
   "distance": 100
  }
 ],
 "id": "overlay_C6D2E616_D212_9696_41D4_52045642ACD1",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 176.99,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -13.29,
   "hfov": 16.63
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "PhotoPlayList",
 "items": [
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1310ED64_0234_00AB_4177_923E34C9D7A2_0",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1310ED64_0234_00AB_4177_923E34C9D7A2_1",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.photo_12AF3944_0234_00EB_417B_5933712B1D28",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.photo_12D9BA85_0234_0075_4154_BB125A4EBA30",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.photo_120EBBE7_0234_07B5_4178_F873CECD4931",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.photo_0DF6FD06_0234_0077_4144_EB34EBDD5568",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.photo_120BEEBD_0234_0195_4167_53A59D5A008E",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.photo_1205000E_0234_0077_417F_F6496DA9B0B6",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.photo_120A419C_0234_039B_4168_E1AD18AAA74D",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  }
 ],
 "id": "album_1310ED64_0234_00AB_4177_923E34C9D7A2_AlbumPlayList"
},
{
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "ViewerAreaLabeled_0F3AAAE5_01D4_01B5_4176_9B8394942E94",
 "left": 0,
 "toolTipPaddingTop": 4,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "paddingBottom": 0,
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "right": 0,
 "playbackBarHeadShadowBlurRadius": 3,
 "minWidth": 1,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipBorderRadius": 3,
 "toolTipPaddingLeft": 6,
 "playbackBarLeft": 0,
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "paddingRight": 0,
 "borderSize": 0,
 "displayTooltipInTouchScreens": true,
 "toolTipBorderColor": "#767676",
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "minHeight": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipOpacity": 1,
 "toolTipFontSize": 12,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "class": "ViewerArea",
 "playbackBarRight": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "toolTipTextShadowBlurRadius": 3,
 "progressBarBorderSize": 6,
 "playbackBarProgressBorderSize": 0,
 "toolTipPaddingBottom": 4,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowColor": "#333333",
 "paddingLeft": 0,
 "paddingTop": 0,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarBorderRadius": 0,
 "transitionDuration": 500,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 1,
 "toolTipFontStyle": "normal",
 "progressLeft": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowVerticalLength": 0,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": 0,
 "bottom": 0,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "transitionMode": "blending",
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "shadow": false,
 "progressHeight": 6,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#606060",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "data": {
  "name": "Viewer info 1"
 }
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE, this.camera_5525A5AC_4F0D_2598_41D0_82797DE06D9E); this.mainPlayList.set('selectedIndex', 7)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2BD9A5_45D0_EB0B_41CF_BCC2D1E2A0A3",
   "pitch": -21.79,
   "yaw": 1,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 16.1,
   "distance": 100
  }
 ],
 "id": "overlay_765295A4_6586_E9A0_41D5_122E225EABDA",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 1,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -21.79,
   "hfov": 16.1
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F, this.camera_551435BA_4F0D_25F8_41D1_1372D59CCEB6); this.mainPlayList.set('selectedIndex', 4)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2BA9A5_45D0_EB0B_41CC_8D2A0DAC465C",
   "pitch": -25.5,
   "yaw": 177.86,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 16.1,
   "distance": 100
  }
 ],
 "id": "overlay_DC37420E_D21D_8E77_41BE_F59617726B7F",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 177.86,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -25.5,
   "hfov": 16.1
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_550205C8_4F0D_2598_41CB_1C9C0D25240B, this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753); this.startPanoramaWithCamera(this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A, this.camera_550205C8_4F0D_2598_41CB_1C9C0D25240B); this.mainPlayList.set('selectedIndex', 19)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4ADE59C1_45D0_EB0B_41CE_8F26D96FFD7A",
   "pitch": 0.85,
   "yaw": -3.55,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 8.96,
   "distance": 100
  }
 ],
 "id": "overlay_C2DE861B_D233_969D_41D4_4EDF3B95B0D6",
 "data": {
  "label": "Circle Door 02"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -3.55,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": 0.85,
   "hfov": 8.96
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55F1D5D7_4F0D_2588_41CA_D826C751C1A1, this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753); this.startPanoramaWithCamera(this.panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7, this.camera_55F1D5D7_4F0D_2588_41CA_D826C751C1A1); this.mainPlayList.set('selectedIndex', 3)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4ADE29C3_45D0_EB0F_41C1_98E854A7C6BB",
   "pitch": -8.43,
   "yaw": 113.38,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 8.08,
   "distance": 100
  }
 ],
 "id": "overlay_C3937EDF_D232_B796_41DF_F1F16D50D073",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 113.38,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -8.43,
   "hfov": 8.08
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_5A85052E_4F0D_3A9B_41CB_8FA1E78156D0, this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670); this.startPanoramaWithCamera(this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A, this.camera_5A85052E_4F0D_3A9B_41CB_8FA1E78156D0); this.mainPlayList.set('selectedIndex', 9)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B29D9A7_45D0_EB17_41BF_CFA4198F4716",
   "pitch": -16.5,
   "yaw": -71.99,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 21.27,
   "distance": 100
  }
 ],
 "id": "overlay_70E77907_6585_BADB_419C_2F06F65469CB",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -71.99,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -16.5,
   "hfov": 21.27
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_557BE554_4F0D_3A8F_41BF_E0EA4B040572, this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670); this.startPanoramaWithCamera(this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1, this.camera_557BE554_4F0D_3A8F_41BF_E0EA4B040572); this.mainPlayList.set('selectedIndex', 12)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B29A9A8_45D0_EB19_41AA_CA07DC24ACC8",
   "pitch": -13.99,
   "yaw": 86.28,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 21.52,
   "distance": 100
  }
 ],
 "id": "overlay_73ED2036_6585_AB3D_41C7_834F0F27BF27",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 86.28,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -13.99,
   "hfov": 21.52
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 11)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B28E9A8_45D0_EB19_41BA_F4F28DF2A346",
   "pitch": -4.42,
   "yaw": 3.91,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 15.14,
   "distance": 100
  }
 ],
 "id": "overlay_70F8F8A7_6587_9BDC_41D7_06BA1BCF4546",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 3.91,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -4.42,
   "hfov": 15.14
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55700546_4F0D_3A8B_41C3_5829701E8DD1, this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670); this.startPanoramaWithCamera(this.panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6, this.camera_55700546_4F0D_3A8B_41C3_5829701E8DD1); this.mainPlayList.set('selectedIndex', 10)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B28B9A9_45D0_EB1B_41C7_8A5917695DA1",
   "pitch": -8.36,
   "yaw": -27.85,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 15.03,
   "distance": 100
  }
 ],
 "id": "overlay_729B0F97_6583_95FB_41D5_C4E7C4200074",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -27.85,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_1_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -8.36,
   "hfov": 15.03
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_5539559D_4F0D_25B8_41D2_7939F868158B, this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1); this.startPanoramaWithCamera(this.panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5, this.camera_5539559D_4F0D_25B8_41D2_7939F868158B); this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD459B2_45D0_EB09_41C0_55A25C5A7139",
   "pitch": -5.56,
   "yaw": -155.66,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17.95,
   "distance": 100
  }
 ],
 "id": "overlay_7138D633_659D_B734_41D1_A71AA8CC9CD3",
 "data": {
  "label": "Circle Door 02"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -155.66,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -5.56,
   "hfov": 17.95
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_555DF580_4F0D_2587_41D2_EB6EF140B506, this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1); this.startPanoramaWithCamera(this.panorama_6E08B698_6582_EA6F_4199_C26EF7D69670, this.camera_555DF580_4F0D_2587_41D2_EB6EF140B506); this.mainPlayList.set('selectedIndex', 8)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD429B3_45D0_EB0F_41C5_968D31620931",
   "pitch": -15.09,
   "yaw": -73.05,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 22.92,
   "distance": 100
  }
 ],
 "id": "overlay_71892BEB_659D_FD2B_41D8_CA2C095CFC8E",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -73.05,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -15.09,
   "hfov": 22.92
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_554AD58F_4F0D_2598_41C0_D65A29A9D83D, this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1); this.startPanoramaWithCamera(this.panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A, this.camera_554AD58F_4F0D_2598_41C0_D65A29A9D83D); this.mainPlayList.set('selectedIndex', 9)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD489B3_45D0_EB0F_41A3_4008E4A35D6C",
   "pitch": -7.58,
   "yaw": -66.33,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 15.05,
   "distance": 100
  }
 ],
 "id": "overlay_711C4B70_6582_FD35_41BB_491137C51F55",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -66.33,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -7.58,
   "hfov": 15.05
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "PhotoPlayList",
 "items": [
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_0",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_1",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_2",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_3",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_4",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_5",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_6",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_7",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_8",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_9",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_10",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_11",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  },
  {
   "class": "PhotoPlayListItem",
   "media": "this.album_1599A26C_0274_00BB_4166_69A8BF21E56C_12",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_inside"
   }
  }
 ],
 "id": "album_1599A26C_0274_00BB_4166_69A8BF21E56C_AlbumPlayList"
},
{
 "class": "PanoramaPlayListItem",
 "end": "this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false, -1, this.effect_F321341A_D212_B24C_41E9_29FA937E922D, 'hideEffect', false); if(this.existsKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')){ if(this.getKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920')) { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true, -1, this.effect_59BE481E_4F0D_2AB8_41A8_A592084F7BAA, 'showEffect', false); } else { this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_6F7D89D7_46DF_AB08_41B1_B402EB3ED0BC, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920'); if(this.existsKey('visibility_ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2')){ if(this.getKey('visibility_ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2')) { this.setComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, true, -1, this.effect_5DB355F6_4AD2_80CD_41C1_8CED282B110F, 'showEffect', false); } else { this.setComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, false, -1, this.effect_59BE381F_4F0D_2AB8_41CD_73F3BA703955, 'hideEffect', false); } }; this.unregisterKey('visibility_ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2'); if(this.existsKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')){ if(this.getKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765')) { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true, -1, this.effect_59BE281F_4F0D_2AB8_41B4_66557339C4CD, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B8BF5_06DA_3AA3_4187_3151C6AC1276, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765'); if(this.existsKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')){ if(this.getKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D')) { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true, -1, this.effect_59BEE81F_4F0D_2AB8_41B9_27719099143C, 'showEffect', false); } else { this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125BABF6_06DA_3AA1_4184_B9A6B37F43D0, 'hideEffect', false); } }; this.unregisterKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D'); if(this.existsKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')){ if(this.getKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B')) { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true, -1, this.effect_59BED81F_4F0D_2AB8_41BC_2E7D0679E38E, 'showEffect', false); } else { this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, -1, this.effect_599FCFCF_4A55_80DB_41CE_B956FB494F7A, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B'); if(this.existsKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')){ if(this.getKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600')) { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true, -1, this.effect_59BEC81F_4F0D_2AB8_41D3_1CB0715BD760, 'showEffect', false); } else { this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_599F3FCF_4A55_80DB_415D_312C1AFAD1AF, 'hideEffect', false); } }; this.unregisterKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600'); if(this.existsKey('visibility_Label_56669FC4_45D0_E709_41CA_97A91230009F')){ if(this.getKey('visibility_Label_56669FC4_45D0_E709_41CA_97A91230009F')) { this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true, -1, this.effect_5B2C4FBE_4630_A779_41C2_265097E7FAFE, 'showEffect', false); } else { this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false, -1, this.effect_59BEB81F_4F0D_2AB8_41AB_978CF852F4FD, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_56669FC4_45D0_E709_41CA_97A91230009F'); if(this.existsKey('visibility_Label_563B85C4_45D0_5B09_41CB_518A56160042')){ if(this.getKey('visibility_Label_563B85C4_45D0_5B09_41CB_518A56160042')) { this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true, -1, this.effect_5B2CFFBF_4630_A777_41CA_724C5AAF4126, 'showEffect', false); } else { this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false, -1, this.effect_59BE9820_4F0D_2A88_41B4_1789812A51D6, 'hideEffect', false); } }; this.unregisterKey('visibility_Label_563B85C4_45D0_5B09_41CB_518A56160042')",
 "player": "this.MainViewerPanoramaPlayer",
 "begin": "this.registerKey('visibility_Label_563B85C4_45D0_5B09_41CB_518A56160042', this.Label_563B85C4_45D0_5B09_41CB_518A56160042.get('visible')); this.registerKey('visibility_Label_56669FC4_45D0_E709_41CA_97A91230009F', this.Label_56669FC4_45D0_E709_41CA_97A91230009F.get('visible')); this.registerKey('visibility_Container_169B519C_0274_039B_414A_050E9DAE8600', this.Container_169B519C_0274_039B_414A_050E9DAE8600.get('visible')); this.registerKey('visibility_Container_0F381AE5_01D4_01B5_4175_8D61D573211B', this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B.get('visible')); this.registerKey('visibility_IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D', this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D.get('visible')); this.registerKey('visibility_IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765', this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765.get('visible')); this.registerKey('visibility_ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2', this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2.get('visible')); this.registerKey('visibility_Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920', this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920.get('visible')); this.setEndToItemIndex(this.mainPlayList, 1, 2); this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, false); this.setComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, true, -1, this.effect_F321741A_D212_B24C_41D2_BB30BDD9761D, 'showEffect', false); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false); this.setComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, false, -1, this.effect_6F7D89D7_46DF_AB08_41B1_B402EB3ED0BC, 'hideEffect', false); this.keepComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, false); this.setComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, true, -1, this.effect_5DB355F6_4AD2_80CD_41C1_8CED282B110F, 'showEffect', false); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false); this.setComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, false, -1, this.effect_125B8BF5_06DA_3AA3_4187_3151C6AC1276, 'hideEffect', false); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false); this.setComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, false, -1, this.effect_125BABF6_06DA_3AA1_4184_B9A6B37F43D0, 'hideEffect', false); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false); this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, -1, this.effect_599FCFCF_4A55_80DB_41CE_B956FB494F7A, 'hideEffect', false); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false); this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, -1, this.effect_599F3FCF_4A55_80DB_415D_312C1AFAD1AF, 'hideEffect', false); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, false); this.setComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true, -1, this.effect_5B2C4FBE_4630_A779_41C2_265097E7FAFE, 'showEffect', false); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, false); this.setComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true, -1, this.effect_5B2CFFBF_4630_A777_41CA_724C5AAF4126, 'showEffect', false)",
 "media": "this.panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E",
 "camera": "this.panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_camera",
 "id": "PanoramaPlayListItem_5AA7850A_4F0D_3A98_41C1_DDEF62EEB784",
 "start": "this.keepComponentVisibility(this.Label_CE743697_D2F5_BE44_4180_250F7A5E7F82, true); this.keepComponentVisibility(this.Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920, true); this.keepComponentVisibility(this.ThumbnailList_DE1F331D_D0CF_38BE_41E1_AB8DB3B330A2, true); this.keepComponentVisibility(this.IconButton_14313D69_06D6_3FA3_4192_AFC2094C7765, true); this.keepComponentVisibility(this.IconButton_147C39A1_06DA_26A2_4193_E7A62C20484D, true); this.keepComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, true); this.keepComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, true); this.keepComponentVisibility(this.Label_56669FC4_45D0_E709_41CA_97A91230009F, true); this.keepComponentVisibility(this.Label_563B85C4_45D0_5B09_41CB_518A56160042, true)"
},
{
 "class": "PhotoPlayList",
 "items": [
  {
   "class": "PhotoPlayListItem",
   "media": "this.photo_58295DF3_4670_6B0F_41D0_0E2DB4FA7DCC",
   "camera": {
    "class": "PhotoCamera",
    "scaleMode": "fit_outside"
   }
  }
 ],
 "id": "album_5C1FEA53_4650_E90F_41C9_B76A98D2BA98_AlbumPlayList"
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55FFB5E5_4F0D_2588_41D1_FD03157F1CBA, this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A); this.startPanoramaWithCamera(this.panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753, this.camera_55FFB5E5_4F0D_2588_41D1_FD03157F1CBA); this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD109C0_45D0_EB09_41B2_421FEF651EEA",
   "pitch": -1.92,
   "yaw": -89.21,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 7.73,
   "distance": 100
  }
 ],
 "id": "overlay_C3E79DE1_D22F_B5AD_41C1_C10A5D600874",
 "data": {
  "label": "Circle Door 02"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -89.21,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -1.92,
   "hfov": 7.73
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55EE05F3_4F0D_2588_41C2_C1FC11ACFE9C, this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A); this.startPanoramaWithCamera(this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475, this.camera_55EE05F3_4F0D_2588_41C2_C1FC11ACFE9C); this.mainPlayList.set('selectedIndex', 13)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD1F9C0_45D0_EB09_41B3_9AAD3FDE915E",
   "pitch": -23.55,
   "yaw": -3.64,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.98,
   "distance": 100
  }
 ],
 "id": "overlay_C037D149_D22E_8AFA_41E1_A0102CC8DB2D",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -3.64,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -23.55,
   "hfov": 11.98
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_55854646_4F0D_268B_41AC_1E7F353222DE, this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475); this.startPanoramaWithCamera(this.panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A, this.camera_55854646_4F0D_268B_41AC_1E7F353222DE); this.mainPlayList.set('selectedIndex', 19)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD559B4_45D0_EB09_41CE_92EDA17A8BBD",
   "pitch": -34.35,
   "yaw": -122.72,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.93,
   "distance": 50
  }
 ],
 "id": "overlay_C0C6D24C_D212_8EFB_41A8_C3C4E3AFA930",
 "data": {
  "label": "Arrow 06b Left"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -122.72,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 51,
      "height": 16
     }
    ]
   },
   "pitch": -34.35,
   "hfov": 14.93
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_54612663_4F0D_2688_41CB_70E1967E385D, this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475); this.startPanoramaWithCamera(this.panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082, this.camera_54612663_4F0D_2688_41CB_70E1967E385D); this.mainPlayList.set('selectedIndex', 14)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD529B4_45D0_EB09_41BB_4476CCB013F8",
   "pitch": -12.5,
   "yaw": -1.93,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.14,
   "distance": 100
  }
 ],
 "id": "overlay_C153EB71_D212_BEAA_41E1_2ADD1DEECE13",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -1.93,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -12.5,
   "hfov": 14.14
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_5471A653_4F0D_2688_41C9_FE9FD9454E4C, this.panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475); this.startPanoramaWithCamera(this.panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE, this.camera_5471A653_4F0D_2688_41C9_FE9FD9454E4C); this.mainPlayList.set('selectedIndex', 16)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD589B4_45D0_EB09_41CA_9EB6AFD1C297",
   "pitch": -19.78,
   "yaw": 39.52,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 17.41,
   "distance": 100
  }
 ],
 "id": "overlay_C16E4779_D215_B69A_41C3_B0265027CF8F",
 "data": {
  "label": "Circle 03b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 39.52,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 39,
      "height": 16
     }
    ]
   },
   "pitch": -19.78,
   "hfov": 17.41
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 15)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD279B5_45D0_EB0B_419F_82F937EFB608",
   "pitch": -6.47,
   "yaw": -0.65,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 5.24,
   "distance": 100
  }
 ],
 "id": "overlay_C1CB5EEF_D216_97B5_41E9_2589F0BBD87C",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -0.65,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_1_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -6.47,
   "hfov": 5.24
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_5A9A8520_4F0D_3A87_41C3_2A0B614A1E16, this.panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49); this.startPanoramaWithCamera(this.panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33, this.camera_5A9A8520_4F0D_3A87_41C3_2A0B614A1E16); this.mainPlayList.set('selectedIndex', 17)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4AD0A9BF_45D0_EB77_41C4_44BF524938A9",
   "pitch": -10.97,
   "yaw": -179.95,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.91,
   "distance": 100
  }
 ],
 "id": "overlay_CB6E5FD5_D217_ADC5_41C9_28DDBC807D5F",
 "data": {
  "label": "Circle 03c"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -179.95,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 61,
      "height": 16
     }
    ]
   },
   "pitch": -10.97,
   "hfov": 14.91
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_546F9671_4F0D_2688_41D1_8FD2F9079C9B, this.panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5); this.startPanoramaWithCamera(this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F, this.camera_546F9671_4F0D_2688_41D1_8FD2F9079C9B); this.mainPlayList.set('selectedIndex', 4)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2859A6_45D0_EB09_41C2_DF4C93201945",
   "pitch": -61.61,
   "yaw": 102.92,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.06,
   "distance": 50
  }
 ],
 "id": "overlay_76723383_6586_AA61_41B5_B5CF4697C49B",
 "data": {
  "label": "Arrow 06b Left"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 102.92,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 51,
      "height": 16
     }
    ]
   },
   "pitch": -61.61,
   "hfov": 11.06
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_545E6680_4F0D_2788_41B4_4EDD33C4A117, this.panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5); this.startPanoramaWithCamera(this.panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1, this.camera_545E6680_4F0D_2788_41B4_4EDD33C4A117); this.mainPlayList.set('selectedIndex', 12)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B28C9A6_45D0_EB09_41C7_63D8579E39B5",
   "pitch": -7.02,
   "yaw": 3.48,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.17,
   "distance": 100
  }
 ],
 "id": "overlay_765F7237_6587_EAA0_41CF_3EB50982AE58",
 "data": {
  "label": "Circle Door 02"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 3.48,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": -7.02,
   "hfov": 11.17
  }
 ],
 "rollOverDisplay": false
},
{
 "toolTipPaddingRight": 6,
 "toolTipBorderSize": 1,
 "id": "ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95",
 "left": 0,
 "toolTipPaddingTop": 4,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "paddingBottom": 0,
 "borderRadius": 0,
 "toolTipDisplayTime": 600,
 "right": 0,
 "playbackBarHeadShadowBlurRadius": 3,
 "minWidth": 1,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "toolTipBorderRadius": 3,
 "toolTipPaddingLeft": 6,
 "playbackBarLeft": 0,
 "playbackBarHeadHeight": 15,
 "progressBackgroundColorDirection": "vertical",
 "progressBarBorderColor": "#0066FF",
 "progressBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "playbackBarBottom": 0,
 "paddingRight": 0,
 "borderSize": 0,
 "displayTooltipInTouchScreens": true,
 "toolTipBorderColor": "#767676",
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "minHeight": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipOpacity": 1,
 "toolTipFontSize": 12,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeight": 10,
 "class": "ViewerArea",
 "playbackBarRight": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "toolTipTextShadowBlurRadius": 3,
 "progressBarBorderSize": 6,
 "playbackBarProgressBorderSize": 0,
 "toolTipPaddingBottom": 4,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontWeight": "normal",
 "toolTipShadowColor": "#333333",
 "paddingLeft": 0,
 "paddingTop": 0,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarBorderRadius": 0,
 "transitionDuration": 500,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowOpacity": 1,
 "toolTipFontStyle": "normal",
 "progressLeft": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "playbackBarBorderSize": 0,
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "toolTipShadowVerticalLength": 0,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "top": 0,
 "bottom": 0,
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadShadowHorizontalLength": 0,
 "transitionMode": "blending",
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "progressBottom": 2,
 "toolTipBackgroundColor": "#F6F6F6",
 "shadow": false,
 "progressHeight": 6,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "toolTipFontColor": "#606060",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "data": {
  "name": "Viewer info 2"
 }
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.setCameraSameSpotAsMedia(this.camera_59BE381C_4F0D_2AB8_41D0_6119A7E36390, this.panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F); this.startPanoramaWithCamera(this.panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5, this.camera_59BE381C_4F0D_2AB8_41D0_6119A7E36390); this.mainPlayList.set('selectedIndex', 6)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2A499D_45D0_EB3B_41C1_8C38703985B0",
   "pitch": -14.24,
   "yaw": 53.38,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.23,
   "distance": 100
  }
 ],
 "id": "overlay_77C17514_658D_AE60_41C6_6AB78B609189",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 53.38,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -14.24,
   "hfov": 10.23
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6FE921A0_6585_69A0_41D4_26752AF7513C, this.camera_59B4680F_4F0D_2A98_41D2_7E087037EC16); this.mainPlayList.set('selectedIndex', 5)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2A199E_45D0_EB39_41C1_FEE7A7139BA4",
   "pitch": -15.89,
   "yaw": -30.43,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.77,
   "distance": 50
  }
 ],
 "id": "overlay_7478BB59_6583_7AE0_41B1_0E2A6602D090",
 "data": {
  "label": "Arrow 06a Right-Up"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -30.43,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 29,
      "height": 16
     }
    ]
   },
   "pitch": -15.89,
   "hfov": 11.77
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 2)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2AE99F_45D0_EB37_41C0_56C0A7D074D0",
   "pitch": 0.97,
   "yaw": -162.57,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 15.27,
   "distance": 100
  }
 ],
 "id": "overlay_DF0C89B1_D21D_9DAD_41D4_CF3F2B73EA84",
 "data": {
  "label": "Circle Door 02"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -162.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_2_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 16,
      "height": 16
     }
    ]
   },
   "pitch": 0.97,
   "hfov": 15.27
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "yaw": 48.99,
   "hfov": 2.61,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_3_0.png",
      "class": "ImageResourceLevel",
      "width": 49,
      "height": 72
     }
    ]
   },
   "pitch": -18.82
  }
 ],
 "id": "overlay_EF7F34CB_E0F5_1A40_41E7_5A0EF6A012A5",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 48.99,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 15,
      "height": 23
     }
    ]
   },
   "pitch": -18.82,
   "hfov": 2.61
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_4_0.png",
      "class": "ImageResourceLevel",
      "width": 237,
      "height": 50
     }
    ]
   },
   "pitch": -18.77,
   "yaw": 56.51,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 12.66,
   "distance": 50
  }
 ],
 "id": "overlay_EF7F24CB_E0F5_1A40_41EB_0D20E5847524",
 "data": {
  "label": "Masuk Via Tangga"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 56.51,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_4_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 75,
      "height": 16
     }
    ]
   },
   "pitch": -18.77,
   "hfov": 12.66
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "yaw": -31.97,
   "hfov": 2.73,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_5_0.png",
      "class": "ImageResourceLevel",
      "width": 49,
      "height": 72
     }
    ]
   },
   "pitch": -8.04
  }
 ],
 "id": "overlay_EF87B162_E0FB_FA40_41AC_8706CD473E8E",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -31.97,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_5_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 15,
      "height": 23
     }
    ]
   },
   "pitch": -8.04,
   "hfov": 2.73
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_6_0.png",
      "class": "ImageResourceLevel",
      "width": 236,
      "height": 49
     }
    ]
   },
   "pitch": -7.89,
   "yaw": -24.46,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 13.23,
   "distance": 50
  }
 ],
 "id": "overlay_EF87D162_E0FB_FA40_41E1_C80B06BD3DFC",
 "data": {
  "label": "Masuk Via Lift"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -24.46,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_6_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 77,
      "height": 15
     }
    ]
   },
   "pitch": -7.89,
   "hfov": 13.23
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 20)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_4B2D199C_45D0_EB39_41C7_F04E166905A5",
   "pitch": -18.19,
   "yaw": 4.5,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.71,
   "distance": 100
  }
 ],
 "id": "overlay_74714C90_6585_9E7F_41D9_5FA1A1C1039A",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 4.5,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_1_HS_0_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -18.19,
   "hfov": 9.71
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "yaw": -38.28,
   "hfov": 2.75,
   "distance": 50,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_1_HS_1_0.png",
      "class": "ImageResourceLevel",
      "width": 49,
      "height": 72
     }
    ]
   },
   "pitch": -4.57
  }
 ],
 "id": "overlay_7441E353_6583_AAE0_41C1_8F782EB8C78D",
 "data": {
  "label": "Image"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -38.28,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_1_HS_1_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 15,
      "height": 23
     }
    ]
   },
   "pitch": -4.57,
   "hfov": 2.75
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_1_HS_2_0.png",
      "class": "ImageResourceLevel",
      "width": 164,
      "height": 50
     }
    ]
   },
   "pitch": -4.68,
   "yaw": -32.61,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 9.23,
   "distance": 50
  }
 ],
 "id": "overlay_77057510_6582_AE60_41AE_323176E3B781",
 "data": {
  "label": "Lahan Parkir"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": -32.61,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_1_HS_2_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 52,
      "height": 16
     }
    ]
   },
   "pitch": -4.68,
   "hfov": 9.23
  }
 ],
 "rollOverDisplay": false
},
{
 "class": "HotspotPanoramaOverlay",
 "enabledInCardboard": true,
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 1)"
  }
 ],
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_653B01EE_465F_DB19_4162_6970B0CBDE65",
   "pitch": -7.42,
   "yaw": 152.64,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 6.39,
   "distance": 100
  }
 ],
 "id": "overlay_5934D159_4650_FB3B_41CD_23FE6C1B4998",
 "data": {
  "label": "Arrow 06b"
 },
 "maps": [
  {
   "class": "HotspotPanoramaOverlayMap",
   "yaw": 152.64,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0_HS_3_0_0_map.gif",
      "class": "ImageResourceLevel",
      "width": 32,
      "height": 16
     }
    ]
   },
   "pitch": -7.42,
   "hfov": 6.39
  }
 ],
 "rollOverDisplay": false
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "paddingLeft": 0,
 "id": "Label_CE743697_D2F5_BE44_4180_250F7A5E7F82",
 "left": 0,
 "backgroundOpacity": 0,
 "width": 454,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "textShadowBlurRadius": 10,
 "propagateClick": true,
 "verticalAlign": "top",
 "top": 5,
 "text": "Virtual Tour",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "fontSize": 90,
 "fontColor": "#FFFFFF",
 "horizontalAlign": "left",
 "shadow": false,
 "fontStyle": "normal",
 "class": "Label",
 "textShadowHorizontalLength": 0,
 "height": 86,
 "textShadowOpacity": 1,
 "textShadowVerticalLength": 0,
 "data": {
  "name": "Virtual Tour"
 },
 "paddingTop": 0,
 "textShadowColor": "#000000",
 "fontWeight": "bold"
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Book",
 "paddingLeft": 0,
 "id": "Label_CE742697_D2F5_BE44_41C7_474628514678",
 "left": 0,
 "backgroundOpacity": 0,
 "width": 388,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "textShadowBlurRadius": 10,
 "propagateClick": true,
 "verticalAlign": "top",
 "text": "dolor sit amet, consectetur ",
 "bottom": 0,
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "fontSize": 41,
 "fontColor": "#FFFFFF",
 "horizontalAlign": "left",
 "shadow": false,
 "fontStyle": "normal",
 "class": "Label",
 "textShadowHorizontalLength": 0,
 "height": 46,
 "textShadowOpacity": 1,
 "textShadowVerticalLength": 0,
 "visible": false,
 "data": {
  "name": "text 2"
 },
 "paddingTop": 0,
 "textShadowColor": "#000000",
 "fontWeight": "normal"
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "paddingLeft": 0,
 "id": "Label_CE335E81_D2F3_AE3C_41E1_211E475BC75A",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": 454,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "textShadowBlurRadius": 10,
 "propagateClick": true,
 "verticalAlign": "top",
 "top": "3.76%",
 "text": "Ballroom",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "fontSize": 90,
 "fontColor": "#FFFFFF",
 "horizontalAlign": "left",
 "shadow": false,
 "fontStyle": "normal",
 "class": "Label",
 "textShadowHorizontalLength": 0,
 "height": 86,
 "textShadowOpacity": 1,
 "textShadowVerticalLength": 0,
 "visible": false,
 "data": {
  "name": "Ballroom"
 },
 "paddingTop": 0,
 "textShadowColor": "#000000",
 "fontWeight": "bold"
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "paddingLeft": 0,
 "id": "Label_F00FC399_E135_1EC0_41E7_2FF230525D08",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": 454,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "textShadowBlurRadius": 10,
 "propagateClick": true,
 "verticalAlign": "top",
 "top": "3.76%",
 "text": "Pena Hall",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "fontSize": 90,
 "fontColor": "#FFFFFF",
 "horizontalAlign": "left",
 "shadow": false,
 "fontStyle": "normal",
 "class": "Label",
 "textShadowHorizontalLength": 0,
 "height": 86,
 "textShadowOpacity": 1,
 "textShadowVerticalLength": 0,
 "visible": false,
 "data": {
  "name": "Pena Hall"
 },
 "paddingTop": 0,
 "textShadowColor": "#000000",
 "fontWeight": "bold"
},
{
 "textDecoration": "none",
 "fontFamily": "Open Sans",
 "paddingLeft": 25,
 "id": "Label_6C2D911B_46D0_7B3F_41CD_008CE9CE7920",
 "left": "-1.4%",
 "backgroundOpacity": 0.5,
 "width": 407.65,
 "paddingBottom": 5,
 "borderRadius": 15,
 "minWidth": 1,
 "propagateClick": false,
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0
 ],
 "text": "Akses masuk melalui Pintu Masuk gedung Graha Pena",
 "bottom": -9.65,
 "backgroundColor": [
  "#FFFFFF"
 ],
 "borderSize": 0,
 "paddingRight": 1,
 "minHeight": 1,
 "fontSize": "12.971000000000002px",
 "backgroundColorDirection": "vertical",
 "horizontalAlign": "left",
 "shadow": false,
 "fontColor": "#000000",
 "class": "Label",
 "height": 44,
 "visible": false,
 "data": {
  "name": "Akses Masuk"
 },
 "fontStyle": "normal",
 "paddingTop": 1,
 "fontWeight": "bold"
},
{
 "shadowVerticalLength": 0,
 "shadowHorizontalLength": 0,
 "layout": "horizontal",
 "children": [
  "this.Container_0F3ABAE5_01D4_01B5_4168_15B0DF78341C",
  "this.Container_0F3B2AE5_01D4_01B5_414C_3338AC793250"
 ],
 "id": "Container_0F3A8AE5_01D4_01B5_4168_B11E8260CD32",
 "left": "10%",
 "backgroundOpacity": 1,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingBottom": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "right": "10%",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "5%",
 "bottom": "5%",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarWidth": 10,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": true,
 "class": "Container",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "data": {
  "name": "Global"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 25,
 "shadowSpread": 1,
 "paddingLeft": 0
},
{
 "layout": "vertical",
 "paddingLeft": 0,
 "children": [
  "this.IconButton_0F386AE5_01D4_01B5_4148_11B287089C43"
 ],
 "id": "Container_0F384AE5_01D4_01B5_417D_4F14A7AD701E",
 "left": "10%",
 "backgroundOpacity": 0,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "right": "10%",
 "minWidth": 1,
 "overflow": "visible",
 "propagateClick": false,
 "verticalAlign": "top",
 "top": "5%",
 "bottom": "80%",
 "horizontalAlign": "right",
 "borderSize": 0,
 "paddingRight": 20,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "shadow": false,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "class": "Container",
 "data": {
  "name": "Container X global"
 },
 "paddingTop": 20
},
{
 "shadowVerticalLength": 0,
 "shadowHorizontalLength": 0,
 "layout": "horizontal",
 "children": [
  "this.Container_169A519C_0274_039B_417E_42BCDF443D6A",
  "this.Container_169BE19C_0274_039B_4165_2E704F6450A2"
 ],
 "id": "Container_169A619C_0274_039B_4136_8C8129C9DEA0",
 "left": "10%",
 "backgroundOpacity": 1,
 "shadowColor": "#000000",
 "borderRadius": 0,
 "shadowOpacity": 0.3,
 "paddingBottom": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "right": "10%",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "top": "5%",
 "bottom": "5%",
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarWidth": 10,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": true,
 "class": "Container",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "data": {
  "name": "Global"
 },
 "paddingTop": 0,
 "shadowBlurRadius": 25,
 "shadowSpread": 1,
 "paddingLeft": 0
},
{
 "layout": "vertical",
 "paddingLeft": 0,
 "children": [
  "this.IconButton_169B619C_0274_039B_417A_18B8F7724540"
 ],
 "id": "Container_169B719C_0274_039B_4180_E837AC595D3B",
 "left": "10%",
 "backgroundOpacity": 0,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "right": "10%",
 "minWidth": 1,
 "overflow": "visible",
 "propagateClick": false,
 "verticalAlign": "top",
 "top": "5%",
 "bottom": "80%",
 "horizontalAlign": "right",
 "borderSize": 0,
 "paddingRight": 20,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "shadow": false,
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "class": "Container",
 "data": {
  "name": "Container X global"
 },
 "paddingTop": 20
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "paddingLeft": 0,
 "id": "Label_56669FC4_45D0_E709_41CA_97A91230009F",
 "left": "1.77%",
 "backgroundOpacity": 0,
 "width": 367.35,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "textShadowBlurRadius": 10,
 "propagateClick": true,
 "verticalAlign": "top",
 "text": "Graha Pena Batam",
 "bottom": "44.32%",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "fontSize": "56px",
 "fontColor": "#000000",
 "horizontalAlign": "left",
 "shadow": false,
 "fontStyle": "normal",
 "class": "Label",
 "textShadowHorizontalLength": 0,
 "height": 61.55,
 "textShadowOpacity": 0.33,
 "textShadowVerticalLength": 0,
 "data": {
  "name": "Virtual Tour"
 },
 "paddingTop": 0,
 "textShadowColor": "#000000",
 "fontWeight": "bold"
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "paddingLeft": 0,
 "id": "Label_563B85C4_45D0_5B09_41CB_518A56160042",
 "left": "1.97%",
 "backgroundOpacity": 0,
 "width": 208.65,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "textShadowBlurRadius": 10,
 "propagateClick": true,
 "verticalAlign": "bottom",
 "top": "41.85%",
 "text": "Virtual Tour",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "fontSize": "40px",
 "fontColor": "#0C6BD4",
 "horizontalAlign": "left",
 "shadow": false,
 "fontStyle": "normal",
 "class": "Label",
 "textShadowHorizontalLength": 0,
 "height": 42.6,
 "textShadowOpacity": 0.33,
 "textShadowVerticalLength": 0,
 "data": {
  "name": "Virtual Tour"
 },
 "paddingTop": 0,
 "textShadowColor": "#000000",
 "fontWeight": "bold"
},
{
 "paddingLeft": 20,
 "height": "12.047%",
 "id": "HTMLText_519CAF0C_45D7_A719_41CE_7DC4845DF66C",
 "left": "0.53%",
 "backgroundOpacity": 0,
 "width": "33.104%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingBottom": 20,
 "minWidth": 1,
 "propagateClick": false,
 "bottom": "35.99%",
 "borderSize": 0,
 "paddingRight": 20,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarVisible": "always",
 "shadow": false,
 "class": "HTMLText",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "HTMLText53815"
 },
 "paddingTop": 20,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-size:12px;font-family:Arial, Helvetica, sans-serif;\">Kenali setiap sudut Graha Pena Batam melalui tur virtual interaktif sebelum mengadakan acara anda.</SPAN></DIV></div>"
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "shadowBlurRadius": 15,
 "paddingLeft": 0,
 "id": "Button_509F46B4_45D0_7909_41A1_F4FEA0A8FC92",
 "left": "2.12%",
 "backgroundOpacity": 1,
 "width": 163.35,
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "rollOverShadow": false,
 "paddingBottom": 0,
 "borderRadius": 0,
 "pressedBackgroundColorRatios": [
  0
 ],
 "iconWidth": 0,
 "minWidth": 1,
 "iconHeight": 0,
 "propagateClick": false,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0
 ],
 "pressedBackgroundOpacity": 1,
 "pressedBackgroundColor": [
  "#004595"
 ],
 "rollOverBackgroundOpacity": 0.8,
 "bottom": "30.25%",
 "rollOverBackgroundColor": [
  "#FF361B"
 ],
 "backgroundColor": [
  "#0869D1"
 ],
 "borderSize": 0,
 "mode": "push",
 "paddingRight": 0,
 "minHeight": 1,
 "label": "START TOUR",
 "horizontalAlign": "center",
 "rollOverBackgroundColorRatios": [
  0
 ],
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "shadow": false,
 "click": "this.setPanoramaCameraWithCurrentSpot(this.PanoramaPlayListItem_5AA7850A_4F0D_3A98_41C1_DDEF62EEB784);; this.mainPlayList.set('selectedIndex', 1); this.setComponentVisibility(this.Container_57776368_45F3_BF19_41CB_FB214540E552, false, 0, this.effect_5996DEDE_4A4E_80FD_41C7_B95A1F586922, 'hideEffect', false)",
 "class": "Button",
 "fontSize": "25px",
 "height": 44.25,
 "fontColor": "#FFFFFF",
 "pressedFontStyle": "normal",
 "layout": "horizontal",
 "data": {
  "name": "Button house info"
 },
 "fontStyle": "normal",
 "paddingTop": 0,
 "cursor": "hand",
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4B2919A9_45D0_EB1B_41C8_9E0D42C1A352",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4B29F9A9_45D0_EB1B_41D0_5824AB3F0B2A",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FDF1DA6_6582_99A0_41D5_19C30737EA5A_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD659AA_45D0_EB19_41D1_5F1D66382C64",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4AD039B7_45D0_EB77_41A6_F141FF73C66C",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD089B8_45D0_EB79_41CE_DF9B083BC572",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE8A701_6585_AA60_41C2_C6BF32ED6DDE_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD3E9B8_45D0_EB79_41C2_221F1146B60A",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4B2F5996_45D0_EB09_41AF_123711CC1118",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF90B86_6585_FA60_4140_66A41AC88D0E_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4B2FC998_45D0_EB39_41D0_3B848B8CD369",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_4B2889A7_45D0_EB17_41C8_0F3D3FDF1568",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEB7836_6585_66A0_41C4_3ADECEFD9EBE_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ],
 "id": "AnimatedImageResource_4B2969A7_45D0_EB17_41CF_DB4A5538B307",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4B2CC99B_45D0_EB3F_41CA_1088C8CA5A79",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FFE71DA_6585_E9E0_41D6_484D055674AD_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ],
 "id": "AnimatedImageResource_4B2C899B_45D0_EB3F_41A6_D25928D75EAA",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD639AA_45D0_EB19_41C5_88B67F54F252",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD699AA_45D0_EB19_41C8_F4098D9A0778",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE8B371_6582_AAA1_41B6_B36BB2092BA6_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ],
 "id": "AnimatedImageResource_4AD759AB_45D0_EB1F_41CF_73A66435F048",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4AD3F9B6_45D0_EB09_419A_31C70BF2502F",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_7BE48731_7038_1E36_41C8_D983A4C3FB01_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD049B7_45D0_EB77_41C9_13FF8D84EF2F",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD729AB_45D0_EB1F_41C4_CEFB474ED8BF",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE8292F_6582_A6A0_41D8_6A980068BF72_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD789AD_45D0_EB16_41D0_644FBDDC0B61",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_4AD049B9_45D0_EB7B_41B9_D3FE2FC73C6D",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEDFCEB_6585_BFA0_41D0_D5A4A002BD33_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD029B9_45D0_EB7B_41BE_E2BA9EBE0854",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4AD2D9B5_45D0_EB0B_41A9_578E3DEFA06E",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4AD2B9B5_45D0_EB0B_41D0_7DBFD04BD3F1",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEE2AD5_6585_9BE0_41D2_FD6B210CA082_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD329B6_45D0_EB09_41C1_E8C97A337F4B",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_4B2BD9A5_45D0_EB0B_41CF_BCC2D1E2A0A3",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE921A0_6585_69A0_41D4_26752AF7513C_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_4B2BA9A5_45D0_EB0B_41CC_8D2A0DAC465C",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ],
 "id": "AnimatedImageResource_4ADE59C1_45D0_EB0B_41CE_8F26D96FFD7A",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FED1EC8_6585_9BEF_41CF_0B0E4F85B753_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_4ADE29C3_45D0_EB0F_41C1_98E854A7C6BB",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4B29D9A7_45D0_EB17_41BF_CFA4198F4716",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4B29A9A8_45D0_EB19_41AA_CA07DC24ACC8",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4B28E9A8_45D0_EB19_41BA_F4F28DF2A346",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6E08B698_6582_EA6F_4199_C26EF7D69670_1_HS_3_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4B28B9A9_45D0_EB1B_41C7_8A5917695DA1",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ],
 "id": "AnimatedImageResource_4AD459B2_45D0_EB09_41C0_55A25C5A7139",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4AD429B3_45D0_EB0F_41C5_968D31620931",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF6CEE3_6585_7BA0_4189_26892E9367F1_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD489B3_45D0_EB0F_41A3_4008E4A35D6C",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ],
 "id": "AnimatedImageResource_4AD109C0_45D0_EB09_41B2_421FEF651EEA",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE2A8CA_6585_A7E0_41CB_599A4B9F199A_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_4AD1F9C0_45D0_EB09_41B3_9AAD3FDE915E",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 640,
   "height": 300
  }
 ],
 "id": "AnimatedImageResource_4AD559B4_45D0_EB09_41CE_92EDA17A8BBD",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4AD529B4_45D0_EB09_41BB_4476CCB013F8",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 660
  }
 ],
 "id": "AnimatedImageResource_4AD589B4_45D0_EB09_41CA_9EB6AFD1C297",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEAF4E4_6585_6FA7_416E_469D5FF61475_1_HS_3_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD279B5_45D0_EB0B_419F_82F937EFB608",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FE2E2DE_6585_ABE0_41C5_425C971C7D49_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 1080,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4AD0A9BF_45D0_EB77_41C4_44BF524938A9",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 640,
   "height": 300
  }
 ],
 "id": "AnimatedImageResource_4B2859A6_45D0_EB09_41C2_DF4C93201945",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF3DF0F_6582_BA60_41BF_D29E5032C7E5_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ],
 "id": "AnimatedImageResource_4B28C9A6_45D0_EB09_41C7_63D8579E39B5",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_4B2A499D_45D0_EB3B_41C1_8C38703985B0",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_1_0.png",
   "class": "ImageResourceLevel",
   "width": 520,
   "height": 420
  }
 ],
 "id": "AnimatedImageResource_4B2A199E_45D0_EB39_41C1_FEE7A7139BA4",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FEF8B2A_6582_9AA0_41C8_6C36CA9F967F_1_HS_2_0.png",
   "class": "ImageResourceLevel",
   "width": 800,
   "height": 1200
  }
 ],
 "id": "AnimatedImageResource_4B2AE99F_45D0_EB37_41C0_56C0A7D074D0",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_1_HS_0_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_4B2D199C_45D0_EB39_41C7_F04E166905A5",
 "frameDuration": 41
},
{
 "colCount": 4,
 "class": "AnimatedImageResource",
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_6FF7F4DB_6585_EFE0_41C9_F4929CA788E7_0_HS_3_0.png",
   "class": "ImageResourceLevel",
   "width": 480,
   "height": 360
  }
 ],
 "id": "AnimatedImageResource_653B01EE_465F_DB19_4162_6970B0CBDE65",
 "frameDuration": 41
},
{
 "layout": "absolute",
 "paddingLeft": 0,
 "children": [
  "this.ViewerAreaLabeled_0F3AAAE5_01D4_01B5_4176_9B8394942E94",
  "this.Container_0F3B4AE5_01D4_01B5_4167_F5F0974356C0"
 ],
 "height": "100%",
 "id": "Container_0F3ABAE5_01D4_01B5_4168_15B0DF78341C",
 "backgroundOpacity": 1,
 "width": "85%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0
 ],
 "horizontalAlign": "center",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000"
 ],
 "contentOpaque": false,
 "data": {
  "name": "-left"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.5
},
{
 "layout": "vertical",
 "paddingLeft": 50,
 "children": [
  "this.Container_0F3BCAE5_01D4_01B5_4165_8952609A4956",
  "this.Container_0F3BEAE5_01D4_01B5_417B_2DB49333CE19",
  "this.Container_0F385AE5_01D4_01B5_4128_718EAC2382EC"
 ],
 "height": "100%",
 "id": "Container_0F3B2AE5_01D4_01B5_414C_3338AC793250",
 "backgroundOpacity": 1,
 "width": "50%",
 "scrollBarWidth": 10,
 "paddingBottom": 20,
 "borderRadius": 0,
 "minWidth": 460,
 "overflow": "visible",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "horizontalAlign": "left",
 "paddingRight": 50,
 "borderSize": 0,
 "scrollBarColor": "#0069A3",
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 0,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "data": {
  "name": "-right"
 },
 "paddingTop": 20,
 "scrollBarOpacity": 0.51
},
{
 "paddingLeft": 0,
 "id": "IconButton_0F386AE5_01D4_01B5_4148_11B287089C43",
 "backgroundOpacity": 0,
 "width": "25%",
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 50,
 "rollOverIconURL": "skin/IconButton_0F386AE5_01D4_01B5_4148_11B287089C43_rollover.jpg",
 "transparencyActive": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_0F386AE5_01D4_01B5_4148_11B287089C43.jpg",
 "borderSize": 0,
 "mode": "push",
 "paddingRight": 0,
 "minHeight": 50,
 "click": "this.setComponentVisibility(this.Container_0F381AE5_01D4_01B5_4175_8D61D573211B, false, 0, null, null, false)",
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_0F386AE5_01D4_01B5_4148_11B287089C43_pressed.jpg",
 "maxWidth": 60,
 "shadow": false,
 "height": "75%",
 "pressedRollOverIconURL": "skin/IconButton_0F386AE5_01D4_01B5_4148_11B287089C43_pressed_rollover.jpg",
 "maxHeight": 60,
 "class": "IconButton",
 "data": {
  "name": "X"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "layout": "absolute",
 "paddingLeft": 0,
 "children": [
  "this.ViewerAreaLabeled_169A419C_0274_039B_4170_20BA13B74B95",
  "this.Container_169A319C_0274_039B_4175_A0D30EFAA010"
 ],
 "height": "100%",
 "id": "Container_169A519C_0274_039B_417E_42BCDF443D6A",
 "backgroundOpacity": 1,
 "width": "85%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0
 ],
 "horizontalAlign": "center",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#000000"
 ],
 "contentOpaque": false,
 "data": {
  "name": "-left"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.5
},
{
 "layout": "vertical",
 "paddingLeft": 50,
 "children": [
  "this.Container_169BD19C_0274_039B_411D_A238C9B63480",
  "this.Container_169BC19C_0274_039B_4165_835C4D0638E8",
  "this.Container_169B919C_0274_039B_417C_44C2F8A5D0A2"
 ],
 "height": "100%",
 "id": "Container_169BE19C_0274_039B_4165_2E704F6450A2",
 "backgroundOpacity": 1,
 "width": "50%",
 "scrollBarWidth": 10,
 "paddingBottom": 20,
 "borderRadius": 0,
 "minWidth": 460,
 "overflow": "visible",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "horizontalAlign": "left",
 "paddingRight": 50,
 "borderSize": 0,
 "scrollBarColor": "#0069A3",
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 0,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "data": {
  "name": "-right"
 },
 "paddingTop": 20,
 "scrollBarOpacity": 0.51
},
{
 "paddingLeft": 0,
 "id": "IconButton_169B619C_0274_039B_417A_18B8F7724540",
 "backgroundOpacity": 0,
 "width": "25%",
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 50,
 "rollOverIconURL": "skin/IconButton_169B619C_0274_039B_417A_18B8F7724540_rollover.jpg",
 "transparencyActive": false,
 "propagateClick": false,
 "verticalAlign": "middle",
 "iconURL": "skin/IconButton_169B619C_0274_039B_417A_18B8F7724540.jpg",
 "borderSize": 0,
 "mode": "push",
 "paddingRight": 0,
 "minHeight": 50,
 "click": "this.setComponentVisibility(this.Container_169B519C_0274_039B_414A_050E9DAE8600, false, 0, null, null, false)",
 "horizontalAlign": "center",
 "pressedIconURL": "skin/IconButton_169B619C_0274_039B_417A_18B8F7724540_pressed.jpg",
 "maxWidth": 60,
 "shadow": false,
 "height": "75%",
 "pressedRollOverIconURL": "skin/IconButton_169B619C_0274_039B_417A_18B8F7724540_pressed_rollover.jpg",
 "maxHeight": 60,
 "class": "IconButton",
 "data": {
  "name": "X"
 },
 "paddingTop": 0,
 "cursor": "hand"
},
{
 "layout": "horizontal",
 "paddingLeft": 0,
 "children": [
  "this.IconButton_0F3B7AE5_01D4_01B5_4140_DF47036F9FA1",
  "this.Container_0F3B6AE5_01D4_01B5_4171_F20ED15E70FE",
  "this.IconButton_0F3B0AE5_01D4_01B5_4165_89CDE1BDB127"
 ],
 "id": "Container_0F3B4AE5_01D4_01B5_4167_F5F0974356C0",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "0%",
 "horizontalAlign": "left",
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "data": {
  "name": "Container arrows"
 },
 "paddingTop": 0,
 "height": "100%"
},
{
 "layout": "horizontal",
 "paddingLeft": 0,
 "id": "Container_0F3BCAE5_01D4_01B5_4165_8952609A4956",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "horizontalAlign": "right",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 0,
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 0,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "height": 60,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "Container space"
 },
 "paddingTop": 20,
 "scrollBarOpacity": 0.5
},
{
 "layout": "vertical",
 "paddingLeft": 0,
 "children": [
  "this.HTMLText_0F3B9AE5_01D4_01B5_4160_3DC696F66CD4",
  "this.Button_0F3BAAE5_01D4_01B5_4170_B812CD08C499"
 ],
 "height": "100%",
 "id": "Container_0F3BEAE5_01D4_01B5_417B_2DB49333CE19",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 30,
 "borderRadius": 0,
 "minWidth": 100,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarColor": "#E73B2C",
 "minHeight": 520,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "data": {
  "name": "Container text"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.79
},
{
 "layout": "horizontal",
 "paddingLeft": 0,
 "id": "Container_0F385AE5_01D4_01B5_4128_718EAC2382EC",
 "backgroundOpacity": 0.3,
 "width": 370,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "horizontalAlign": "left",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "height": 40,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "Container space"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.5
},
{
 "layout": "horizontal",
 "paddingLeft": 0,
 "children": [
  "this.IconButton_169A119C_0274_039B_4175_598273203FBC",
  "this.Container_169A019C_0274_039B_4179_2FE959B2B28E",
  "this.IconButton_169BF19C_0274_039B_4179_D1940808CC32"
 ],
 "id": "Container_169A319C_0274_039B_4175_A0D30EFAA010",
 "left": "0%",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "middle",
 "top": "0%",
 "horizontalAlign": "left",
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "data": {
  "name": "Container arrows"
 },
 "paddingTop": 0,
 "height": "100%"
},
{
 "layout": "horizontal",
 "paddingLeft": 0,
 "id": "Container_169BD19C_0274_039B_411D_A238C9B63480",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "horizontalAlign": "right",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 0,
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 0,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "height": 60,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "Container space"
 },
 "paddingTop": 20,
 "scrollBarOpacity": 0.5
},
{
 "layout": "vertical",
 "paddingLeft": 0,
 "children": [
  "this.HTMLText_169BB19C_0274_039B_4154_EF7531692D64",
  "this.Button_169BA19C_0274_039B_417E_E7FA129F6F6C"
 ],
 "height": "100%",
 "id": "Container_169BC19C_0274_039B_4165_835C4D0638E8",
 "backgroundOpacity": 0.3,
 "width": "100%",
 "scrollBarWidth": 10,
 "paddingBottom": 30,
 "borderRadius": 0,
 "minWidth": 100,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "scrollBarColor": "#E73B2C",
 "minHeight": 520,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "contentOpaque": false,
 "data": {
  "name": "Container text"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.79
},
{
 "layout": "horizontal",
 "paddingLeft": 0,
 "id": "Container_169B919C_0274_039B_417C_44C2F8A5D0A2",
 "backgroundOpacity": 0.3,
 "width": 370,
 "scrollBarWidth": 10,
 "paddingBottom": 0,
 "borderRadius": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "backgroundColorRatios": [
  0,
  1
 ],
 "horizontalAlign": "left",
 "backgroundColor": [
  "#FFFFFF",
  "#FFFFFF"
 ],
 "borderSize": 0,
 "scrollBarColor": "#000000",
 "minHeight": 1,
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "backgroundColorDirection": "vertical",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "height": 40,
 "contentOpaque": false,
 "visible": false,
 "data": {
  "name": "Container space"
 },
 "paddingTop": 0,
 "scrollBarOpacity": 0.5
},
{
 "layout": "absolute",
 "paddingLeft": 0,
 "id": "Container_0F3B6AE5_01D4_01B5_4171_F20ED15E70FE",
 "backgroundOpacity": 0,
 "width": "80%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "horizontalAlign": "left",
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "data": {
  "name": "Container separator"
 },
 "paddingTop": 0,
 "height": "30%"
},
{
 "paddingLeft": 10,
 "height": "100%",
 "id": "HTMLText_0F3B9AE5_01D4_01B5_4160_3DC696F66CD4",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingBottom": 20,
 "minWidth": 1,
 "propagateClick": false,
 "scrollBarColor": "#04A3E1",
 "paddingRight": 10,
 "borderSize": 0,
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "shadow": false,
 "class": "HTMLText",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "HTMLText"
 },
 "paddingTop": 0,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:7.5vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:6.4vh;font-family:'Bebas Neue Bold';\">Pena Ballro</SPAN><SPAN STYLE=\"font-size:6.4vh;font-family:'Bebas Neue Bold';\">o</SPAN><SPAN STYLE=\"font-size:6.4vh;font-family:'Bebas Neue Bold';\">m</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:3.11vh;font-family:'Bebas Neue Bold';\">Rp15.000.000 (Weekday)</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.28vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Pena Ballroom merupakan salah satu venue atau gedung serbaguna yang berada di lantai 2 Graha Pena Batam. Venue ini dirancang untuk mendukung berbagai jenis acara, mulai dari acara formal hingga perayaan berskala besar, seperti:</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Resepsi pernikahan</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Seminar dan konferensi</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Meeting dan gathering perusahaan</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Peluncuran produk</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Reuni maupun event publik lainnya</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:3.11vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:3.11vh;font-family:'Bebas Neue Bold';\"><B>Fasilitas &amp; Kapasitas:</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Pena Ballroom memiliki kapasitas hingga sekitar </SPAN><SPAN STYLE=\"font-size:1.65vh;\"><B>500 tamu</B></SPAN><SPAN STYLE=\"font-size:1.65vh;\">, tergantung pada konsep dan tata letak acara, sehingga sangat cocok digunakan untuk acara pernikahan maupun kegiatan perusahaan berskala besar.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Fasilitas yang tersedia meliputi:</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Sound system dan panggung</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Kursi dan meja sesuai kebutuhan setup acara</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Ruang ganti / ruang persiapan</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Area parkir yang luas</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Ruang salat (sesuai permintaan manajemen)</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Selain itu, kebutuhan pendukung seperti catering, meja VIP, prasmanan, dekorasi, dan perlengkapan tambahan lainnya dapat disediakan oleh penyelenggara acara atau vendor mitra.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:3.11vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:3.11vh;font-family:'Bebas Neue Bold';\"><B>Harga sewa:</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.28vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Weekday (Senin\u2013Jumat): mulai dari </SPAN><SPAN STYLE=\"font-size:1.65vh;\"><B>\u00b1 Rp15.000.000</B></SPAN><SPAN STYLE=\"font-size:1.65vh;\"> untuk penggunaan maksimal 8 jam.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"><B>Catatan:</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Harga sewa dapat berubah sesuai hari pelaksanaan, durasi acara, kebutuhan tambahan, ukuran ruang, serta kebijakan manajemen. Harga tersebut merupakan biaya sewa ruang/venue saja dan belum termasuk catering, dekorasi, maupun layanan tambahan lainnya.</SPAN></SPAN></DIV></div>"
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "shadowBlurRadius": 6,
 "paddingLeft": 0,
 "height": "9%",
 "id": "Button_0F3BAAE5_01D4_01B5_4170_B812CD08C499",
 "backgroundOpacity": 0.7,
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "paddingBottom": 0,
 "width": "46%",
 "borderRadius": 0,
 "iconWidth": 32,
 "minWidth": 1,
 "iconHeight": 32,
 "propagateClick": false,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0
 ],
 "pressedBackgroundOpacity": 1,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "rollOverBackgroundOpacity": 1,
 "paddingRight": 0,
 "borderSize": 0,
 "mode": "push",
 "minHeight": 1,
 "label": "BOOK NOW",
 "horizontalAlign": "center",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "shadow": false,
 "click": "this.openLink('http://wa.me/628576117317', '_blank')",
 "class": "Button",
 "fontSize": "3vh",
 "backgroundColor": [
  "#04A3E1"
 ],
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "data": {
  "name": "Button"
 },
 "fontStyle": "normal",
 "paddingTop": 0,
 "cursor": "hand",
 "fontWeight": "normal",
 "shadowSpread": 1
},
{
 "layout": "absolute",
 "paddingLeft": 0,
 "id": "Container_169A019C_0274_039B_4179_2FE959B2B28E",
 "backgroundOpacity": 0,
 "width": "80%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingBottom": 0,
 "minWidth": 1,
 "overflow": "scroll",
 "propagateClick": false,
 "verticalAlign": "top",
 "horizontalAlign": "left",
 "scrollBarColor": "#000000",
 "paddingRight": 0,
 "borderSize": 0,
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "shadow": false,
 "class": "Container",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "contentOpaque": false,
 "data": {
  "name": "Container separator"
 },
 "paddingTop": 0,
 "height": "30%"
},
{
 "paddingLeft": 10,
 "height": "100%",
 "id": "HTMLText_169BB19C_0274_039B_4154_EF7531692D64",
 "backgroundOpacity": 0,
 "width": "100%",
 "scrollBarWidth": 10,
 "borderRadius": 0,
 "paddingBottom": 20,
 "minWidth": 1,
 "propagateClick": false,
 "scrollBarColor": "#04A3E1",
 "paddingRight": 10,
 "borderSize": 0,
 "minHeight": 1,
 "scrollBarVisible": "rollOver",
 "shadow": false,
 "class": "HTMLText",
 "scrollBarMargin": 2,
 "scrollBarOpacity": 0.5,
 "data": {
  "name": "HTMLText"
 },
 "paddingTop": 0,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:7.5vh;font-family:'Bebas Neue Bold';\">___</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:6.4vh;font-family:'Bebas Neue Bold';\">Pena Hall</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:3.11vh;font-family:'Bebas Neue Bold';\">Rp 9.600.000 (Weekday)</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#04a3e1;font-size:3.11vh;font-family:'Bebas Neue Bold';\">Rp12.000.000 (Weekend)</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.28vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Pena Hall merupakan salah satu venue atau gedung serbaguna di Batam yang digunakan untuk berbagai jenis acara, baik formal maupun nonformal, seperti:</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Resepsi pernikahan</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Seminar dan konferensi</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Meeting dan gathering perusahaan</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Peluncuran produk</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Reuni maupun event publik lainnya</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Venue ini merupakan bagian dari Gedung Graha Pena Batam, sebuah gedung komersial dan perkantoran yang berlokasi di kawasan Batam Centre / Teluk Tering, salah satu area strategis dan pusat pemerintahan di Kota Batam.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:3.11vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:3.11vh;font-family:'Bebas Neue Bold';\"><B>Fasilitas &amp; Kapasitas:</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Pena Hall memiliki kapasitas yang fleksibel sesuai konsep dan tata letak acara, di antaranya:</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 </SPAN><SPAN STYLE=\"font-size:1.65vh;\"><B>\u00b1 1.000 orang</B></SPAN><SPAN STYLE=\"font-size:1.65vh;\"> \u2014 konsep standing party</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 </SPAN><SPAN STYLE=\"font-size:1.65vh;\"><B>\u00b1 800 orang</B></SPAN><SPAN STYLE=\"font-size:1.65vh;\"> \u2014 theater seating</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 </SPAN><SPAN STYLE=\"font-size:1.65vh;\"><B>\u00b1 600 orang</B></SPAN><SPAN STYLE=\"font-size:1.65vh;\"> \u2014 classroom setup</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 </SPAN><SPAN STYLE=\"font-size:1.65vh;\"><B>\u00b1 300 orang</B></SPAN><SPAN STYLE=\"font-size:1.65vh;\"> \u2014 round table setup</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Kapasitas dapat menyesuaikan dengan kebutuhan dan layout acara, khususnya untuk acara pernikahan atau event berskala besar.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Fasilitas yang tersedia meliputi:</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Sound system dan panggung</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Kursi dan meja sesuai setup acara</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Ruang ganti / ruang persiapan</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Area parkir yang luas</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 Ruang salat (sesuai permintaan manajemen)</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Selain itu, fasilitas pendukung seperti catering, meja VIP, prasmanan, dekorasi, dan perlengkapan tambahan lainnya umumnya disediakan oleh penyelenggara acara atau vendor mitra.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><p STYLE=\"margin:0; line-height:3.11vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:3.11vh;font-family:'Bebas Neue Bold';\"><B>Harga Sewa:</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:0.73vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"><B>Weekday (Senin\u2013Jumat)</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 \u00b1 Rp8.000.000 / 6 jam</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 \u00b1 Rp9.600.000 / 8 jam</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"><B>Weekend (Sabtu\u2013Minggu)</B></SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 \u00b1 Rp10.000.000 / 6 jam</SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"> \u2022 \u00b1 Rp12.000.000 / 8 jam</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Harga sewa tersebut sudah termasuk fasilitas dasar seperti kursi hingga \u00b1400 pcs, sound system, projector, stage, meja tamu, dan perlengkapan standar lainnya.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\"><B>Catatan:</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Harga dapat berubah sewaktu-waktu tergantung hari pelaksanaan, durasi penggunaan, ukuran ruang, kebutuhan tambahan seperti dekorasi, konsumsi, extra sound system, serta kebijakan manajemen venue.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0vh;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"font-size:1.65vh;\">Biaya sewa di atas merupakan harga untuk penggunaan ruang/event space dan belum termasuk katering, dekorasi, maupun layanan tambahan lainnya.</SPAN></SPAN></DIV><p STYLE=\"margin:0; line-height:1.65vh;\"><BR STYLE=\"letter-spacing:0vh;color:#000000;font-size:0.73vh;font-family:Arial, Helvetica, sans-serif;\"/></p></div>"
},
{
 "textDecoration": "none",
 "fontFamily": "Bebas Neue Bold",
 "shadowBlurRadius": 6,
 "paddingLeft": 0,
 "height": "9%",
 "id": "Button_169BA19C_0274_039B_417E_E7FA129F6F6C",
 "backgroundOpacity": 0.7,
 "iconBeforeLabel": true,
 "shadowColor": "#000000",
 "pressedBackgroundColorRatios": [
  0
 ],
 "paddingBottom": 0,
 "width": "46%",
 "borderRadius": 0,
 "iconWidth": 32,
 "minWidth": 1,
 "iconHeight": 32,
 "propagateClick": false,
 "borderColor": "#000000",
 "verticalAlign": "middle",
 "backgroundColorRatios": [
  0
 ],
 "pressedBackgroundOpacity": 1,
 "pressedBackgroundColor": [
  "#000000"
 ],
 "rollOverBackgroundOpacity": 1,
 "paddingRight": 0,
 "borderSize": 0,
 "mode": "push",
 "minHeight": 1,
 "label": "BOOK NOW",
 "horizontalAlign": "center",
 "backgroundColorDirection": "vertical",
 "gap": 5,
 "shadow": false,
 "click": "this.openLink('http://wa.me/6285761177317', '_blank')",
 "class": "Button",
 "fontSize": "3vh",
 "backgroundColor": [
  "#04A3E1"
 ],
 "fontColor": "#FFFFFF",
 "layout": "horizontal",
 "data": {
  "name": "Button"
 },
 "fontStyle": "normal",
 "paddingTop": 0,
 "cursor": "hand",
 "fontWeight": "normal",
 "shadowSpread": 1
}],
 "horizontalAlign": "left",
 "paddingRight": 0,
 "borderSize": 0,
 "mobileMipmappingEnabled": false,
 "scrollBarColor": "#000000",
 "minHeight": 20,
 "vrPolyfillScale": 0.5,
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "shadow": false,
 "class": "Player",
 "scrollBarMargin": 2,
 "mouseWheelEnabled": true,
 "scripts": {
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "getKey": function(key){  return window[key]; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "existsKey": function(key){  return key in window; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "unregisterKey": function(key){  delete window[key]; },
  "registerKey": function(key, value){  window[key] = value; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } }
 },
 "contentOpaque": false,
 "defaultVRPointer": "laser",
 "data": {
  "name": "Player48748"
 },
 "paddingTop": 0,
 "downloadEnabled": false
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
