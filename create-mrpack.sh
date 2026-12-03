#! /usr/bin/bash

export MINH_ROOTDIR=$(pwd)
export MI_VERSION="2.5.14"

#clear old builds

rm -rf $MINH_ROOTDIR/build/minh*

mkdir -p $MINH_ROOTDIR/build/minh/overrides/mods

#copy in manual overrides

cp -r $MINH_ROOTDIR/src/overrides/* $MINH_ROOTDIR/build/minh/overrides/

#generate optional datapacks

cd $MINH_ROOTDIR/src/datapacks

cd seablock

7z a $MINH_ROOTDIR/build/minh/overrides/datapacks/seablock.zip *

cd ../

cd ../../

#generate & copy in generated kubejs scripts

cd scripts
python3 ./generate-material-startup-js.py

#create packs

sh create-full-packs.sh
cd ..

#move generated files into place

mv $MINH_ROOTDIR/build/materials-generated.js $MINH_ROOTDIR/build/minh/overrides/kubejs/startup_scripts

mv $MINH_ROOTDIR/build/minh-data.zip $MINH_ROOTDIR/build/minh/overrides/kubejs/data
mv $MINH_ROOTDIR/build/minh-resources.zip $MINH_ROOTDIR/build/minh/overrides/kubejs/assets

#add modrinth index

cp $MINH_ROOTDIR/modrinth.index.json $MINH_ROOTDIR/build/minh/

#get external mods (non-modrinth)

cd $MINH_ROOTDIR/build/minh/overrides/mods

wget -i $MINH_ROOTDIR/external-mods.txt

cd ../../

#compile custom mods

mkdir -p $MINH_ROOTDIR/build/mods
cd $MINH_ROOTDIR/build/mods

git clone https://github.com/mmorphig/Northstar-Redux.git

cd Northstar-Redux

git clone https://github.com/mmorphig/Modern-Industrialization.git

chmod +x ./gradlew

./gradlew runData build #Northstar need to generate data

mv $MINH_ROOTDIR/build/mods/Northstar-Redux/build/libs/*+1.21.1.jar $MINH_ROOTDIR/build/minh/overrides/mods #move only the required jar, no javadoc or sources

cd Modern-Industrialization

chmod +x ./gradlew

./gradlew build

mv $MINH_ROOTDIR/build/mods/Northstar-Redux/Modern-Industrialization/build/libs/*$MI_VERSION.jar $MINH_ROOTDIR/build/minh/overrides/mods

cd $MINH_ROOTDIR/build/minh

#zip to mrpack 0 compression because it's not THAT big

zip -0 -r ../minh.mrpack .

cd ../..